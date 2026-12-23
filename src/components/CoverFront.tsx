import type { CardContent } from '../lib/content';
import { EditableText } from './EditableText';

type CoverFrontProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
};

export function CoverFront({ content, editing, onFieldChange }: CoverFrontProps) {
  return (
    <div className="cover-front">
      <div className="text-patch cover-front__title-patch">
        <div className="text-patch__blur" aria-hidden="true" />
        <div className="text-patch__content">
          <EditableText
            className="cover-front__title"
            value={content.coverTitle}
            editing={editing}
            onChange={(value) => onFieldChange('coverTitle', value)}
            ariaLabel="Cover title"
          />
        </div>
      </div>
    </div>
  );
}
