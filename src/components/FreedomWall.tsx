import { useState } from 'react';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { EditableText } from './EditableText';
import { RoughBox } from './RoughBox';
import { WallModal } from './WallModal';

type FreedomWallProps = {
  title: string;
  hint: string;
  editing: boolean;
  onTitleChange: (value: string) => void;
  onHintChange: (value: string) => void;
  notes: WallNote[];
  onAddNote: (text: string) => AddWallNoteResult;
  onDeleteNote: (id: string) => void;
};

export function FreedomWall({
  title,
  hint,
  editing,
  onTitleChange,
  onHintChange,
  notes,
  onAddNote,
  onDeleteNote,
}: FreedomWallProps) {
  const [open, setOpen] = useState(false);

  return (
    <RoughBox className="wall-box" rotate={0.3}>
      <EditableText
        className="wall-box__title"
        value={title}
        editing={editing}
        onChange={onTitleChange}
        ariaLabel="Freedom Wall title"
      />
      <EditableText
        className="wall-box__hint"
        value={hint}
        editing={editing}
        onChange={onHintChange}
        ariaLabel="Freedom Wall hint"
      />
      <button
        className="wall-box__open"
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">✷</span>
        Open the wall
      </button>

      {open ? (
        <WallModal
          title={title}
          notes={notes}
          onClose={() => setOpen(false)}
          onSubmit={(value) => onAddNote(value)}
          onDeleteNote={onDeleteNote}
        />
      ) : null}
    </RoughBox>
  );
}
