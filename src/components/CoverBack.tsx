import { NotebookDoodles } from './NotebookDoodles';
import { NotebookPaper } from './NotebookPaper';
import { ReferenceBulbs } from './ReferenceBulbs';
import { Tree } from './Tree';

export function CoverBack() {
  return (
    <div className="cover-back" aria-label="Inside left page">
      <NotebookPaper variant="left" />
      <div className="cover-back__reference-bulbs">
        <ReferenceBulbs variant="tree" />
      </div>
      <div className="cover-back__tree">
        <Tree />
      </div>
      <NotebookDoodles variant="left" />
      <div className="cover-back__tab" aria-hidden="true" />
    </div>
  );
}
