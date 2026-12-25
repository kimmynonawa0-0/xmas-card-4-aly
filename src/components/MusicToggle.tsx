import { SketchButton } from './SketchButton';

type MusicToggleProps = {
  isPlaying: boolean;
  onToggle: () => void;
};

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <SketchButton
      variant="ghost"
      data-music-toggle
      className={`music-toggle${isPlaying ? ' music-toggle--playing' : ''}`}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      onClick={onToggle}
    >
      <span className="music-toggle__icon" aria-hidden="true">
        {isPlaying ? '♫' : '♪'}
      </span>
      Music
    </SketchButton>
  );
}
