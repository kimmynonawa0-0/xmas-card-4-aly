import { OrnamentRow } from './OrnamentRow';
import { PaperTexture } from './PaperTexture';

export function CoverFront() {
  return (
    <div className="cover-front">
      <PaperTexture className="cover-front__paper" />
      <div className="cover-front__ornaments">
        <OrnamentRow variant="cover" />
      </div>
      <h1 className="cover-front__title">Merry Christmas</h1>
      <p className="cover-front__subtle-note">A little notebook for you</p>
    </div>
  );
}
