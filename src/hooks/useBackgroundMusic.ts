import { useCallback, useEffect, useRef, useState } from 'react';

const MUSIC_SRC = 'audio/mistletoe.mp3';
const TARGET_VOLUME = 0.5;
const FADE_STEP = 0.05;
const FADE_INTERVAL_MS = 100;

type BackgroundMusic = {
  isPlaying: boolean;
};

/**
 * Loops the Christmas song softly in the background.
 *
 * The song tries to start immediately when the page opens. Browsers block
 * audible autoplay until the visitor interacts with the page, so when the
 * first attempt is rejected it retries on the first tap, click, or key press
 * (opening the notebook cover is enough).
 */
export function useBackgroundMusic(): BackgroundMusic {
  // Start in the "playing" state so the pixel crew dances as soon as the
  // page opens, even if the browser holds the audio until the first gesture.
  const [isPlaying, setIsPlaying] = useState(true);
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

  const startPlayback = useCallback(async (): Promise<boolean> => {
    const audio = audioRef.current;

    if (!audio) {
      return false;
    }

    try {
      await audio.play();
      fadeToVolume(TARGET_VOLUME);
      return true;
    } catch {
      // Autoplay was blocked; the first interaction will try again.
      return false;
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

  // Try to play right away, then fall back to the first visitor interaction.
  useEffect(() => {
    let disposed = false;

    const tryStart = () => {
      if (disposed) {
        return;
      }

      void startPlayback().then((started) => {
        if (started) {
          removeGestureListeners();
        }
      });
    };

    const removeGestureListeners = () => {
      document.removeEventListener('pointerdown', tryStart);
      document.removeEventListener('touchstart', tryStart);
      document.removeEventListener('click', tryStart);
      document.removeEventListener('keydown', tryStart);
    };

    document.addEventListener('pointerdown', tryStart);
    document.addEventListener('touchstart', tryStart);
    document.addEventListener('click', tryStart);
    document.addEventListener('keydown', tryStart);

    tryStart();

    return () => {
      disposed = true;
      removeGestureListeners();
    };
  }, [startPlayback]);

  return { isPlaying };
}
