import { useState } from 'react';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { SketchButton } from './SketchButton';
import { WallModal } from './WallModal';

type FreedomWallProps = {
  title: string;
  notes: WallNote[];
  onAddNote: (text: string) => AddWallNoteResult;
  onDeleteNote: (id: string) => void;
};

export function FreedomWall({ title, notes, onAddNote, onDeleteNote }: FreedomWallProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SketchButton
        className="wall-box__open"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">✷</span>
        Open the wall
      </SketchButton>

      {open ? (
        <WallModal
          title={title}
          notes={notes}
          onClose={() => setOpen(false)}
          onSubmit={(value) => onAddNote(value)}
          onDeleteNote={onDeleteNote}
        />
      ) : null}
    </>
  );
}
