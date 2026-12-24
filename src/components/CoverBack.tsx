import { NotebookDoodles } from './NotebookDoodles';
import { NotebookPaper } from './NotebookPaper';
import { OrnamentRow } from './OrnamentRow';
import { Tree } from './Tree';

export function CoverBack() {
  return (
    <div className="cover-back" aria-label="Inside left page">
      <NotebookPaper variant="left" />
      <div className="cover-back__ornaments">
        <OrnamentRow variant="cover" />
      </div>
      <div className="cover-back__tree">
        <Tree />
      </div>
      <NotebookDoodles variant="left" />
      <div className="cover-back__tab" aria-hidden="true" />
    </div>
  );
}
