import { useCallback, useEffect, useState } from 'react';
import { CardScene } from './components/CardScene';
import { DeskScene } from './components/DeskScene';
import { MusicToggle } from './components/MusicToggle';
import { PixelChristmas } from './components/PixelChristmas';
import { SketchButton } from './components/SketchButton';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import {
  defaultCardContent,
  loadCardContent,
  saveCardContent,
  type CardContent,
} from './lib/content';
import {
  canPostWallNote,
  createWallNote,
  loadWallNotes,
  recordWallPost,
  saveWallNotes,
  validateWallNote,
  type AddWallNoteResult,
  type WallNote,
} from './lib/wall';
import {
  isSupabaseConfigured,
  loadSharedWallNotes,
  saveSharedWallNote,
} from './lib/wallClient';

export default function App() {
  const { isPlaying, toggle } = useBackgroundMusic();
  const [content, setContent] = useState<CardContent>(() => loadCardContent());
  const [editing, setEditing] = useState(false);
  const [notes, setNotes] = useState<WallNote[]>([]);

  useEffect(() => {
    saveCardContent(content);
  }, [content]);

  useEffect(() => {
    let cancelled = false;

    async function loadNotes() {
      if (isSupabaseConfigured) {
        try {
          const shared = await loadSharedWallNotes();

          if (!cancelled) {
            setNotes(shared);
          }

          return;
        } catch {
          // Fall back to local notes if Supabase is unavailable.
        }
      }

      if (!cancelled) {
        setNotes(loadWallNotes());
      }
    }

    loadNotes();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      saveWallNotes(notes);
    }
  }, [notes]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    const interval = window.setInterval(async () => {
      try {
        const shared = await loadSharedWallNotes();
        setNotes(shared);
      } catch {
        // Ignore polling failures.
      }
    }, 20_000);

    return () => window.clearInterval(interval);
  }, []);

  const handleFieldChange = useCallback(
    (field: keyof CardContent, value: string) => {
      setContent((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const handleAddNote = useCallback(
    async (name: string, text: string): Promise<AddWallNoteResult> => {
      const validationError = validateWallNote(name, text, notes);

      if (validationError) {
        return validationError;
      }

      if (!canPostWallNote()) {
        return 'Easy there — you can post a few more in a minute.';
      }

      const note = createWallNote(name, text);

      if (isSupabaseConfigured) {
        try {
          const sharedNote = await saveSharedWallNote(note);
          recordWallPost();
          setNotes((current) => [...current, sharedNote]);
          return null;
        } catch {
          return 'The shared wall is unavailable right now.';
        }
      }

      recordWallPost();
      setNotes((current) => [...current, note]);
      return null;
    },
    [notes],
  );

  return (
    <main className="app-shell">
      <DeskScene>
        <PixelChristmas dancing={isPlaying} />
      </DeskScene>
      <div className="app-toolbar" role="toolbar" aria-label="Card tools">
        <SketchButton
          onClick={() => setEditing((value) => !value)}
        >
          {editing ? '✓ Done' : '✎ Edit text'}
        </SketchButton>
        {editing ? (
          <SketchButton
            variant="ghost"
            onClick={() => setContent(defaultCardContent)}
          >
            ↺ Reset
          </SketchButton>
        ) : null}
        <MusicToggle isPlaying={isPlaying} onToggle={toggle} />
      </div>

      <CardScene
        content={content}
        editing={editing}
        onFieldChange={handleFieldChange}
        notes={notes}
        onAddNote={handleAddNote}
      />
      <p className="app-hint">Open the notebook, then turn the letter page to the Freedom Wall.</p>
    </main>
  );
}
