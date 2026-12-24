import { useCallback, useEffect, useState } from 'react';
import { CardScene } from './components/CardScene';
import { DeskScene } from './components/DeskScene';
import {
  defaultCardContent,
  loadCardContent,
  saveCardContent,
  type CardContent,
} from './lib/content';
import {
  canAddWallNote,
  createWallNote,
  loadWallNotes,
  saveWallNotes,
  validateWallNote,
  type AddWallNoteResult,
  type WallNote,
} from './lib/wall';

export default function App() {
  const [content, setContent] = useState<CardContent>(() => loadCardContent());
  const [editing, setEditing] = useState(false);
  const [notes, setNotes] = useState<WallNote[]>(() => loadWallNotes());

  useEffect(() => {
    saveWallNotes(notes);
  }, [notes]);

  useEffect(() => {
    saveCardContent(content);
  }, [content]);

  const handleFieldChange = useCallback(
    (field: keyof CardContent, value: string) => {
      setContent((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const handleAddNote = useCallback((text: string): AddWallNoteResult => {
    const validationError = validateWallNote(text, notes);

    if (validationError) {
      return validationError;
    }

    if (!canAddWallNote(notes)) {
      return 'Easy there — you can pin a few more in a minute.';
    }

    const note = createWallNote(text);
    setNotes((current) => [note, ...current]);
    return null;
  }, [notes]);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  }, []);

  return (
    <main className="app-shell">
      <DeskScene />
      <div className="app-toolbar" role="toolbar" aria-label="Card tools">
        <button
          className="app-toolbar__button"
          type="button"
          onClick={() => setEditing((value) => !value)}
        >
          {editing ? '✓ Done' : '✎ Edit text'}
        </button>
        {editing ? (
          <button
            className="app-toolbar__button app-toolbar__button--ghost"
            type="button"
            onClick={() => setContent(defaultCardContent)}
          >
            ↺ Reset
          </button>
        ) : null}
      </div>

      <CardScene
        content={content}
        editing={editing}
        onFieldChange={handleFieldChange}
        notes={notes}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
      />
      <p className="app-hint">Click the cover or drag the lower-left corner.</p>
    </main>
  );
}
