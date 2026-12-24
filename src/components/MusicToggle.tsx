import { SketchButton } from './SketchButton';
import { useBackgroundMusic } from '../hooks/useBackgroundMusic';

export function MusicToggle() {
  const { isPlaying, toggle } = useBackgroundMusic();

  return (
    <SketchButton
      variant="ghost"
      data-music-toggle
      className={`music-toggle${isPlaying ? ' music-toggle--playing' : ''}`}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      onClick={toggle}
    >
      <span className="music-toggle__icon" aria-hidden="true">
        {isPlaying ? '♫' : '♪'}
      </span>
      Music
    </SketchButton>
  );
}
