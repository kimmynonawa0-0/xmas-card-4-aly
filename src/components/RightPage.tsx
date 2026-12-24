import type { CardContent } from '../lib/content';
import { EditableText } from './EditableText';
import { NotebookDoodles } from './NotebookDoodles';
import { NotebookPaper } from './NotebookPaper';
import { SketchButton } from './SketchButton';

type RightPageProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
  onTurnToWall: () => void;
};

export function RightPage({ content, editing, onFieldChange, onTurnToWall }: RightPageProps) {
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
          <EditableText
            className="letter-box__signature"
            value={content.letterSignature}
            editing={editing}
            onChange={(value) => onFieldChange('letterSignature', value)}
            ariaLabel="Letter signature"
          />
        </div>
      </div>

      <div className="right-page__wall-turn">
        <SketchButton onClick={onTurnToWall}>
          Freedom Wall
          <span aria-hidden="true">→</span>
        </SketchButton>
      </div>

      <NotebookDoodles variant="right" />
      <div className="right-page__tab" aria-hidden="true" />
    </div>
  );
}
