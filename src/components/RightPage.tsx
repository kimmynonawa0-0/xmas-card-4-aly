import type { CardContent } from '../lib/content';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { EditableText } from './EditableText';
import { FreedomWall } from './FreedomWall';
import { NotebookDoodles } from './NotebookDoodles';
import { NotebookPaper } from './NotebookPaper';

type RightPageProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
  notes: WallNote[];
  onAddNote: (text: string) => AddWallNoteResult;
  onDeleteNote: (id: string) => void;
};

export function RightPage({ content, editing, onFieldChange, notes, onAddNote, onDeleteNote }: RightPageProps) {
  return (
    <div className="right-page">
      <NotebookPaper variant="right" />

      <div className="text-slot right-page__title-slot">
        <div className="text-slot__content">
          <EditableText
            className="right-page__title"
            value={content.insideTitle}
            editing={editing}
            onChange={(value) => onFieldChange('insideTitle', value)}
            ariaLabel="Inside title"
          />
        </div>
      </div>

      <div className="text-slot right-page__date-slot">
        <div className="text-slot__content">
          <EditableText
            className="right-page__date"
            value={content.insideDate}
            editing={editing}
            onChange={(value) => onFieldChange('insideDate', value)}
            ariaLabel="Inside date"
          />
        </div>
      </div>

      <div className="text-slot right-page__letter-slot">
        <div className="text-slot__content letter-box">
          <EditableText
            className="letter-box__text"
            value={content.letter}
            editing={editing}
            multiline
            onChange={(value) => onFieldChange('letter', value)}
            ariaLabel="Christmas letter"
          />
        </div>
      </div>

      <div className="text-slot right-page__wall-title-slot">
        <div className="text-slot__content wall-box__title-wrap">
          <EditableText
            className="wall-box__title"
            value={content.wallTitle}
            editing={editing}
            onChange={(value) => onFieldChange('wallTitle', value)}
            ariaLabel="Freedom Wall title"
          />
        </div>
      </div>

      <div className="right-page__wall-action">
        <FreedomWall
          title={content.wallTitle}
          notes={notes}
          onAddNote={onAddNote}
          onDeleteNote={onDeleteNote}
        />
      </div>

      <NotebookDoodles variant="right" />
      <div className="right-page__tab" aria-hidden="true" />
    </div>
  );
}
