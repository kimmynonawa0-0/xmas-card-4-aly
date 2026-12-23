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
      <div className="text-slot cover-front__title-slot">
        <div className="text-slot__content">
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
