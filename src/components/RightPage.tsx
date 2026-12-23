import type { CardContent } from '../lib/content';
import { EditableText } from './EditableText';
import { PaperTexture } from './PaperTexture';
import { RoughBox } from './RoughBox';

type RightPageProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
};

export function RightPage({ content, editing, onFieldChange }: RightPageProps) {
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

      <RoughBox className="wall-box" rotate={0.3}>
        <EditableText
          className="wall-box__title"
          value={content.wallTitle}
          editing={editing}
          onChange={(value) => onFieldChange('wallTitle', value)}
          ariaLabel="Freedom Wall title"
        />
        <EditableText
          className="wall-box__hint"
          value={content.wallHint}
          editing={editing}
          onChange={(value) => onFieldChange('wallHint', value)}
          ariaLabel="Freedom Wall hint"
        />
      </RoughBox>
    </div>
  );
}
