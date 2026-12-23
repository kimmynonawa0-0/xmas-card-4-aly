import { OrnamentRow } from './OrnamentRow';
import { PaperTexture } from './PaperTexture';
import { Tree } from './Tree';

export function CoverBack() {
  return (
    <div className="cover-back">
      <PaperTexture className="cover-back__paper" />
      <div className="cover-back__garland">
        <OrnamentRow variant="garland" />
      </div>
      <div className="cover-back__tree">
        <Tree />
      </div>
    </div>
  );
}
