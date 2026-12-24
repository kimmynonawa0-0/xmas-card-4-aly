import type { CardContent } from '../lib/content';
import { EditableText } from './EditableText';
import { NotebookDoodles } from './NotebookDoodles';
import { NotebookPaper } from './NotebookPaper';
import { OrnamentRow } from './OrnamentRow';

type CoverFrontProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
};

export function CoverFront({ content, editing, onFieldChange }: CoverFrontProps) {
  return (
    <div className="cover-front">
      <NotebookPaper variant="cover" />

      <div className="cover-front__ornaments">
        <OrnamentRow variant="cover" />
      </div>

      <div className="cover-front__title-wrap">
        <div className="cover-front__title-tape" aria-hidden="true" />
        <EditableText
          className="cover-front__title"
          value={content.coverTitle}
          editing={editing}
          onChange={(value) => onFieldChange('coverTitle', value)}
          ariaLabel="Cover title"
        />
      </div>

      <NotebookDoodles variant="cover" />
      <div className="cover-front__tab" aria-hidden="true" />
    </div>
  );
}
