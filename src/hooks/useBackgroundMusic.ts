import { useCallback, useEffect, useRef, useState } from 'react';
import { loadJSON, saveJSON } from '../lib/storage';

const MUSIC_SRC = 'audio/mistletoe.mp3';
const MUSIC_STORAGE_KEY = 'xmas-notebook-card-music-v1';
const TARGET_VOLUME = 0.5;
const FADE_STEP = 0.05;
const FADE_INTERVAL_MS = 100;

type StoredMusicPrefs = {
  muted: boolean;
};

type BackgroundMusic = {
  isPlaying: boolean;
  toggle: () => void;
};

function getStoredMuted(): boolean {
  return loadJSON<StoredMusicPrefs>(MUSIC_STORAGE_KEY, { muted: false }).muted;
}

/**
 * Loops the Christmas song softly in the background.
 *
 * Browsers block audible autoplay, so the song starts on the visitor's
 * first interaction (opening the notebook works nicely). Visitors who
 * muted the song on an earlier visit stay muted until they opt back in.
 */
export function useBackgroundMusic(): BackgroundMusic {
  const [isPlaying, setIsPlaying] = useState(false);
  const mutedRef = useRef(getStoredMuted());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  const stopFade = useCallback(() => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  }, []);

  const fadeToVolume = useCallback(
    (target: number, onDone?: () => void) => {
      const audio = audioRef.current;

      if (!audio) {
        return;
      }

      stopFade();

      if (audio.volume === target) {
        onDone?.();
        return;
      }

      const direction = target > audio.volume ? 1 : -1;

      fadeRef.current = window.setInterval(() => {
        const current = audioRef.current;

        if (!current) {
          stopFade();
          return;
        }

        const next = current.volume + direction * FADE_STEP;

        if (direction > 0 ? next >= target : next <= target) {
          current.volume = target;
          stopFade();
          onDone?.();
          return;
        }

        current.volume = next;
      }, FADE_INTERVAL_MS);
    },
    [stopFade],
  );

  const beginPlayback = useCallback(() => {
    const audio = audioRef.current;

    if (!audio || mutedRef.current) {
      return;
    }

    fadeToVolume(TARGET_VOLUME);

    const pending = audio.play();

    if (pending instanceof Promise) {
      pending.catch(() => {
        // Autoplay was blocked or playback was interrupted; the music
        // toggle is still available for the visitor.
      });
    }
  }, [fadeToVolume]);

  // Set up the looping song once.
  useEffect(() => {
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      stopFade();
      audio.pause();
      audioRef.current = null;
    };
  }, [stopFade]);

  // Wait for the visitor's first interaction before starting the song.
  useEffect(() => {
    if (mutedRef.current) {
      return;
    }

    let started = false;

    const start = (event: Event) => {
      if (started) {
        return;
      }

      const target = event.target;

      if (target instanceof Element && target.closest('[data-music-toggle]')) {
        // Let the music toggle speak for itself.
        return;
      }

      started = true;
      document.removeEventListener('pointerdown', start);
      document.removeEventListener('keydown', start);
      beginPlayback();
    };

    document.addEventListener('pointerdown', start);
    document.addEventListener('keydown', start);

    return () => {
      document.removeEventListener('pointerdown', start);
      document.removeEventListener('keydown', start);
    };
  }, [beginPlayback]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      mutedRef.current = false;
      saveJSON(MUSIC_STORAGE_KEY, { muted: false });
      beginPlayback();
      return;
    }

    mutedRef.current = true;
    saveJSON(MUSIC_STORAGE_KEY, { muted: true });
    fadeToVolume(0, () => audio.pause());
  }, [beginPlayback, fadeToVolume]);

  return { isPlaying, toggle };
}
