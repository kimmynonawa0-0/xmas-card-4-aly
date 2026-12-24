import { useEffect, useRef, useState } from 'react';
import { maxWallNoteLength, type AddWallNoteResult, type WallNote } from '../lib/wall';
import { NoteCard } from './NoteCard';
import { SketchButton } from './SketchButton';

type WallModalProps = {
  title: string;
  notes: WallNote[];
  onClose: () => void;
  onSubmit: (text: string) => AddWallNoteResult;
  onDeleteNote: (id: string) => void;
};

const focusableSelector =
  'button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

export function WallModal({ title, notes, onClose, onSubmit, onDeleteNote }: WallModalProps) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    composerRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocusedRef.current?.focus?.();
    };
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

  const trapFocus = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      onClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const panel = panelRef.current;
    if (!panel) return;

    const focusable = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      (element) => !element.hasAttribute('disabled') && element.offsetParent !== null,
    );

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const canSubmit = draft.trim().length > 0 && !error;

  return (
    <div
      className="wall-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} dialog`}
    >
      <div className="wall-modal__backdrop" onClick={onClose} aria-hidden="true" />

      <section
        ref={panelRef}
        className="wall-modal__panel sketch-paper"
        onKeyDown={trapFocus}
      >
        <div className="wall-modal__tape" aria-hidden="true" />
        <header className="wall-modal__header">
          <div className="wall-modal__heading">
            <span className="wall-modal__sticker" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <path
                  d="M16 3l4 8.5 9.5 1.2-7 6.7 1.8 9.6L16 24.8 8.7 29l1.8-9.6-7-6.7L13 11.5z"
                  fill="var(--yellow)"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h2 className="wall-modal__title">{title}</h2>
          </div>
          <SketchButton
            className="wall-modal__close"
            onClick={onClose}
            aria-label="Close Freedom Wall"
          >
            ✕
          </SketchButton>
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
            <SketchButton
              className="wall-modal__submit"
              type="submit"
              disabled={!canSubmit}
            >
              Pin it
            </SketchButton>
          </div>
        </form>
      </section>
    </div>
  );
}
