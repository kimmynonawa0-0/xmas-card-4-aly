import { useCallback, useEffect, useState } from 'react';
import { CardScene } from './components/CardScene';
import { DeskScene } from './components/DeskScene';
import { SketchButton } from './components/SketchButton';
import {
  defaultCardContent,
  loadCardContent,
  saveCardContent,
  type CardContent,
} from './lib/content';

export default function App() {
  const [content, setContent] = useState<CardContent>(() => loadCardContent());
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    saveCardContent(content);
  }, [content]);

  const handleFieldChange = useCallback(
    (field: keyof CardContent, value: string) => {
      setContent((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  return (
    <main className="app-shell">
      <DeskScene />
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
      </div>

      <CardScene
        content={content}
        editing={editing}
        onFieldChange={handleFieldChange}
      />
      <p className="app-hint">Click the cover or drag the lower-left corner.</p>
    </main>
  );
}
