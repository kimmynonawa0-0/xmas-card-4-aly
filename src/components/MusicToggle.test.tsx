import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MusicToggle } from './MusicToggle';

const storageKey = 'xmas-notebook-card-music-v1';

describe('MusicToggle', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a hand-drawn music button that is off by default', () => {
    render(<MusicToggle />);

    const button = screen.getByRole('button', { name: 'Play background music' });
    expect(button).toHaveClass('sketch-button', 'sketch-button--ghost', 'music-toggle');
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).not.toHaveClass('music-toggle--playing');
  });

  it('plays the music when pressed', () => {
    render(<MusicToggle />);

    const button = screen.getByRole('button', { name: 'Play background music' });
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: 'Mute background music' })).toBe(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('music-toggle--playing');
  });

  it('waits for returning visitors who muted the song', () => {
    window.localStorage.setItem(storageKey, JSON.stringify({ muted: true }));
    render(<MusicToggle />);

    const button = screen.getByRole('button', { name: 'Play background music' });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem(storageKey)).toBe(
      JSON.stringify({ muted: false }),
    );
  });

  it('does not auto-start the song from a pointer press on the toggle', () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play');
    render(<MusicToggle />);

    const button = screen.getByRole('button', { name: 'Play background music' });
    fireEvent.pointerDown(button);

    expect(playSpy).not.toHaveBeenCalled();
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });
});
