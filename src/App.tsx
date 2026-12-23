import { useCallback, useEffect, useState } from 'react';
import { CardScene } from './components/CardScene';
import {
  defaultCardContent,
  loadCardContent,
  saveCardContent,
  type CardContent,
} from './lib/content';
import { createWallNote, type WallNote } from './lib/wall';

export default function App() {
  const [content, setContent] = useState<CardContent>(() => loadCardContent());
  const [editing, setEditing] = useState(false);
  const [notes, setNotes] = useState<WallNote[]>([]);

  useEffect(() => {
    saveCardContent(content);
  }, [content]);

  const handleFieldChange = useCallback(
    (field: keyof CardContent, value: string) => {
      setContent((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const handleAddNote = useCallback((text: string) => {
    const note = createWallNote(text);
    setNotes((current) => [note, ...current]);
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  }, []);

  return (
    <main className="app-shell">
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
