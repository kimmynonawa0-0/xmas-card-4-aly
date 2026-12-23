import type { CardContent } from '../lib/content';
import { EditableText } from './EditableText';
import { OrnamentRow } from './OrnamentRow';
import { PaperTexture } from './PaperTexture';

type CoverFrontProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
};

export function CoverFront({ content, editing, onFieldChange }: CoverFrontProps) {
  return (
    <div className="cover-front">
      <PaperTexture className="cover-front__paper" />
      <div className="cover-front__ornaments">
        <OrnamentRow variant="cover" />
      </div>
      <EditableText
        className="cover-front__title"
        value={content.coverTitle}
        editing={editing}
        onChange={(value) => onFieldChange('coverTitle', value)}
        ariaLabel="Cover title"
      />
      <EditableText
        className="cover-front__subtle-note"
        value={content.coverSubtitle}
        editing={editing}
        onChange={(value) => onFieldChange('coverSubtitle', value)}
        ariaLabel="Cover subtitle"
      />
    </div>
  );
}
