import { useEffect, useRef, useState } from 'react';
import {
  maxWallAuthorLength,
  maxWallNoteLength,
  type AddWallNoteResult,
  type WallNote,
} from '../lib/wall';
import { NotebookPaper } from './NotebookPaper';
import { SketchButton } from './SketchButton';
import { WallMessage } from './WallMessage';

type FreedomWallPageProps = {
  title: string;
  notes: WallNote[];
  onAddNote: (name: string, text: string) => Promise<AddWallNoteResult>;
  onTurnBack: () => void;
};

export function FreedomWallPage({ title, notes, onAddNote, onTurnBack }: FreedomWallPageProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const feed = feedRef.current;

    if (feed) {
      feed.scrollTop = feed.scrollHeight;
    }
  }, [notes]);

  useEffect(() => {
    const textarea = messageRef.current;

    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.max(textarea.scrollHeight, 96)}px`;
    }
  }, [message]);

  const canSubmit = name.trim().length > 0 && message.trim().length > 0 && !error;

  return (
    <div className="freedom-wall-page">
      <NotebookPaper variant="right" />

      <header className="freedom-wall-page__header">
        <div className="freedom-wall-page__heading">
          <span className="freedom-wall-page__sticker" aria-hidden="true">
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
          <h2 className="freedom-wall-page__title">{title}</h2>
        </div>

        <SketchButton
          className="freedom-wall-page__back"
          onClick={onTurnBack}
        >
          <span aria-hidden="true">←</span>
          Letter
        </SketchButton>
      </header>

      <div className="freedom-wall-page__feed" ref={feedRef} role="log" aria-live="polite">
        {notes.length === 0 ? (
          <p className="freedom-wall-page__empty">
            No messages yet. Be the first to write on the wall.
          </p>
        ) : (
          notes.map((note) => <WallMessage key={note.id} note={note} />)
        )}
      </div>

      <form
        className="freedom-wall-page__composer"
        onSubmit={async (event) => {
          event.preventDefault();

          if (!canSubmit) return;

          const result = await onAddNote(name, message);

          if (result) {
            setError(result);
            return;
          }

          setError(null);
          setMessage('');
        }}
      >
        <label className="freedom-wall-page__label" htmlFor="freedom-wall-name">
          Your name
        </label>
        <input
          id="freedom-wall-name"
          className="freedom-wall-page__name"
          value={name}
          maxLength={maxWallAuthorLength}
          onChange={(event) => {
            setName(event.target.value);
            if (error) {
              setError(null);
            }
          }}
          placeholder="Alex"
        />

        <label className="freedom-wall-page__label" htmlFor="freedom-wall-message">
          Message
        </label>
        <textarea
          id="freedom-wall-message"
          ref={messageRef}
          className="freedom-wall-page__input"
          value={message}
          maxLength={maxWallNoteLength}
          onChange={(event) => {
            setMessage(event.target.value);
            if (error) {
              setError(null);
            }
          }}
          placeholder="Write something for the wall…"
          rows={4}
        />

        {error ? (
          <p className="freedom-wall-page__error" role="alert">
            {error}
          </p>
        ) : null}

        <footer className="freedom-wall-page__composer-footer">
          <span className="freedom-wall-page__count">
            {message.length}/{maxWallNoteLength}
          </span>
          <SketchButton
            className="freedom-wall-page__submit"
            type="submit"
            disabled={!canSubmit}
          >
            Post to wall
          </SketchButton>
        </footer>
      </form>
    </div>
  );
}
