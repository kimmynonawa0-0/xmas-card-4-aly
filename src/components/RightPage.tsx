import type { CardContent } from '../lib/content';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { EditableText } from './EditableText';
import { FreedomWall } from './FreedomWall';
import { PaperTexture } from './PaperTexture';
import { RoughBox } from './RoughBox';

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
      <PaperTexture className="right-page__paper" />
      <header className="right-page__header">
        <EditableText
          className="right-page__title"
          value={content.insideTitle}
          editing={editing}
          onChange={(value) => onFieldChange('insideTitle', value)}
          ariaLabel="Inside title"
        />
        <EditableText
          className="right-page__date"
          value={content.insideDate}
          editing={editing}
          onChange={(value) => onFieldChange('insideDate', value)}
          ariaLabel="Inside date"
        />
      </header>

      <RoughBox className="letter-box" rotate={-0.35}>
        <EditableText
          className="letter-box__text"
          value={content.letter}
          editing={editing}
          multiline
          onChange={(value) => onFieldChange('letter', value)}
          ariaLabel="Christmas letter"
        />
      </RoughBox>

      <FreedomWall
        title={content.wallTitle}
        hint={content.wallHint}
        editing={editing}
        onTitleChange={(value) => onFieldChange('wallTitle', value)}
        onHintChange={(value) => onFieldChange('wallHint', value)}
        notes={notes}
        onAddNote={onAddNote}
        onDeleteNote={onDeleteNote}
      />
    </div>
  );
}
