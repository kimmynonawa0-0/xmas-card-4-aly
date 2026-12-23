import { useEffect, useRef, useState } from 'react';
import { maxWallNoteLength, type AddWallNoteResult, type WallNote } from '../lib/wall';
import { NoteCard } from './NoteCard';

type WallModalProps = {
  title: string;
  notes: WallNote[];
  onClose: () => void;
  onSubmit: (text: string) => AddWallNoteResult;
  onDeleteNote: (id: string) => void;
};

export function WallModal({ title, notes, onClose, onSubmit, onDeleteNote }: WallModalProps) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    composerRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const canSubmit = draft.trim().length > 0 && !error;

  return (
    <div
      className="wall-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} dialog`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          onClose();
        }
      }}
    >
      <div className="wall-modal__backdrop" onClick={onClose} aria-hidden="true" />

      <section className="wall-modal__panel">
        <header className="wall-modal__header">
          <h2 className="wall-modal__title">{title}</h2>
          <button className="wall-modal__close" type="button" onClick={onClose} aria-label="Close Freedom Wall">
            ✕
          </button>
        </header>

        <div className="wall-modal__notes" aria-live="polite">
          {notes.length === 0 ? (
            <p className="wall-modal__empty">No notes yet. Be the first to pin something kind.</p>
          ) : (
            notes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                index={index}
                onDelete={() => onDeleteNote(note.id)}
              />
            ))
          )}
        </div>

        <form
          className="wall-modal__composer"
          onSubmit={(event) => {
            event.preventDefault();
            if (!canSubmit) return;

            const result = onSubmit(draft);

            if (result) {
              setError(result);
              return;
            }

            setError(null);
            setDraft('');
          }}
        >
          <textarea
            ref={composerRef}
            className="wall-modal__input"
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              if (error) {
                setError(null);
              }
            }}
            placeholder="Write something for the wall…"
            aria-label="New Freedom Wall note"
            aria-invalid={error ? 'true' : undefined}
            rows={3}
          />
          {error ? (
            <p className="wall-modal__error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="wall-modal__composer-footer">
            <span className="wall-modal__count">
              {draft.length}/{maxWallNoteLength}
            </span>
            <button className="wall-modal__submit" type="submit" disabled={!canSubmit}>
              Pin it
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
