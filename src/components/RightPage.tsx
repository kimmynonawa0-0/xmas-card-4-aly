import type { CardContent } from '../lib/content';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { EditableText } from './EditableText';
import { FreedomWall } from './FreedomWall';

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
      <div className="text-patch right-page__title-patch">
        <div className="text-patch__blur" aria-hidden="true" />
        <div className="text-patch__content">
          <EditableText
            className="right-page__title"
            value={content.insideTitle}
            editing={editing}
            onChange={(value) => onFieldChange('insideTitle', value)}
            ariaLabel="Inside title"
          />
        </div>
      </div>

      <div className="text-patch right-page__date-patch">
        <div className="text-patch__blur" aria-hidden="true" />
        <div className="text-patch__content">
          <EditableText
            className="right-page__date"
            value={content.insideDate}
            editing={editing}
            onChange={(value) => onFieldChange('insideDate', value)}
            ariaLabel="Inside date"
          />
        </div>
      </div>

      <div className="text-patch right-page__letter-patch">
        <div className="text-patch__blur" aria-hidden="true" />
        <div className="text-patch__content">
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

      <div className="text-patch right-page__wall-title-patch">
        <div className="text-patch__blur" aria-hidden="true" />
        <div className="text-patch__content">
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
    </div>
  );
}
