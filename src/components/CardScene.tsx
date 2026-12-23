import { CoverBack } from './CoverBack';
import { CoverFront } from './CoverFront';
import { RightPage } from './RightPage';

type CardSceneProps = {
  open: boolean;
};

export function CardScene({ open }: CardSceneProps) {
  const state = open ? 'open' : 'closed';

  return (
    <div className="card-scene">
      <div className="card-spread" data-state={state}>
        <div className="card-spine" />
        <div className="card-page card-page--right">
          <RightPage />
        </div>
        <div className="card-cover" data-state={state}>
          <div className="card-cover-face card-cover-face--front">
            <CoverFront />
          </div>
          <div className="card-cover-face card-cover-face--back">
            <CoverBack />
          </div>
        </div>
      </div>
    </div>
  );
}
