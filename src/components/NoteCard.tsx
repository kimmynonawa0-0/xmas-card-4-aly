import type { WallNote } from '../lib/wall';

type NoteCardProps = {
  note: WallNote;
  index: number;
  onDelete: () => void;
};

export function NoteCard({ note, index, onDelete }: NoteCardProps) {
  const rotate = ((index % 5) - 2) * 0.7;

  return (
    <article
      className="note-card"
      style={{
        ['--note-color' as string]: note.color,
        ['--note-rotate' as string]: `${rotate}deg`,
      }}
    >
      <p className="note-card__text">{note.text}</p>
      <footer className="note-card__footer">
        <time className="note-card__time" dateTime={note.createdAt}>
          {new Date(note.createdAt).toLocaleDateString()}
        </time>
        <button className="note-card__delete" type="button" onClick={onDelete} aria-label="Delete note">
          ✕
        </button>
      </footer>
    </article>
  );
}
