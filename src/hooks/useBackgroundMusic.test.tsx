import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useBackgroundMusic } from './useBackgroundMusic';

function Harness() {
  const { isPlaying } = useBackgroundMusic();

  return <span data-testid="music-state">{isPlaying ? 'playing' : 'paused'}</span>;
}

describe('useBackgroundMusic', () => {
  let playSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    window.localStorage.clear();
    playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('tries to start the song as soon as the page opens', async () => {
    render(<Harness />);

    await waitFor(() => {
      expect(playSpy).toHaveBeenCalledTimes(1);
    });
    expect(screen.getByTestId('music-state')).toHaveTextContent('playing');
  });

  it('retries on the first interaction when autoplay is blocked', async () => {
    playSpy.mockImplementationOnce(() => Promise.reject(new Error('Autoplay blocked')));

    render(<Harness />);

    await act(async () => {
      await Promise.resolve();
    });
    expect(playSpy).toHaveBeenCalledTimes(1);

    fireEvent.pointerDown(document.body);

    await waitFor(() => {
      expect(playSpy).toHaveBeenCalledTimes(2);
    });
  });

  it('stops listening for interactions once playback has started', async () => {
    render(<Harness />);

    await waitFor(() => {
      expect(playSpy).toHaveBeenCalledTimes(1);
    });
    await act(async () => {
      await Promise.resolve();
    });

    fireEvent.pointerDown(document.body);
    fireEvent.keyDown(document.body);
    fireEvent.click(document.body);

    expect(playSpy).toHaveBeenCalledTimes(1);
  });

  it('fades the song in softly once playback starts', async () => {
    vi.useFakeTimers();
    render(<Harness />);

    await act(async () => {
      await Promise.resolve();
    });

    const audio = playSpy.mock.contexts[0] as HTMLAudioElement;
    expect(audio.volume).toBe(0);

    act(() => {
      vi.advanceTimersByTime(1_200);
    });

    expect(audio.volume).toBe(0.5);
  });
});
