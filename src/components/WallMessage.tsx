import { formatWallNoteDate, type WallNote } from '../lib/wall';

type WallMessageProps = {
  note: WallNote;
};

export function WallMessage({ note }: WallMessageProps) {
  const initial = note.name.trim().charAt(0).toUpperCase() || '?';

  return (
    <article className="wall-message">
      <span
        className="wall-message__avatar"
        style={{ ['--note-color' as string]: note.color }}
        aria-hidden="true"
      >
        {initial}
      </span>

      <div className="wall-message__body">
        <header className="wall-message__header">
          <span className="wall-message__name">{note.name}</span>
          <time className="wall-message__date" dateTime={note.createdAt}>
            {formatWallNoteDate(note.createdAt)}
          </time>
        </header>
        <p className="wall-message__text">{note.text}</p>
      </div>
    </article>
  );
}
