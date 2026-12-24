import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useBackgroundMusic } from './useBackgroundMusic';

const storageKey = 'xmas-notebook-card-music-v1';

function Harness() {
  const { isPlaying, toggle } = useBackgroundMusic();

  return (
    <button type="button" data-music-toggle onClick={toggle}>
      {isPlaying ? 'playing' : 'paused'}
    </button>
  );
}

describe('useBackgroundMusic', () => {
  let playSpy: ReturnType<typeof vi.spyOn>;
  let pauseSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    window.localStorage.clear();
    playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play');
    pauseSpy = vi.spyOn(HTMLMediaElement.prototype, 'pause');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('starts the song on the first interaction anywhere on the page', () => {
    render(<Harness />);
    expect(screen.getByRole('button')).toHaveTextContent('paused');

    fireEvent.pointerDown(document.body);

    expect(playSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button')).toHaveTextContent('playing');
  });

  it('stays muted for visitors who muted the song before', () => {
    window.localStorage.setItem(storageKey, JSON.stringify({ muted: true }));
    render(<Harness />);

    fireEvent.pointerDown(document.body);
    fireEvent.keyDown(document.body);

    expect(playSpy).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toHaveTextContent('paused');
  });

  it('does not auto-start from clicks on the music toggle itself', () => {
    render(<Harness />);
    const button = screen.getByRole('button');

    fireEvent.pointerDown(button);
    expect(playSpy).not.toHaveBeenCalled();

    fireEvent.click(button);
    expect(playSpy).toHaveBeenCalledTimes(1);
    expect(button).toHaveTextContent('playing');
  });

  it('fades the song in and out when toggled, and remembers the choice', () => {
    vi.useFakeTimers();
    render(<Harness />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(playSpy).toHaveBeenCalledTimes(1);
    expect(button).toHaveTextContent('playing');

    act(() => {
      vi.advanceTimersByTime(1_200);
    });
    const audio = playSpy.mock.contexts[0] as HTMLAudioElement;
    expect(audio.volume).toBe(0.5);

    fireEvent.click(button);
    expect(button).toHaveTextContent('playing');

    act(() => {
      vi.advanceTimersByTime(1_200);
    });
    expect(pauseSpy).toHaveBeenCalledTimes(1);
    expect(button).toHaveTextContent('paused');
    expect(window.localStorage.getItem(storageKey)).toBe(
      JSON.stringify({ muted: true }),
    );

    fireEvent.click(button);
    expect(playSpy).toHaveBeenCalledTimes(2);
    expect(window.localStorage.getItem(storageKey)).toBe(
      JSON.stringify({ muted: false }),
    );
  });
});
