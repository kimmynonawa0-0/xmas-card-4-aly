import { NotebookDoodles } from './NotebookDoodles';
import { NotebookPaper } from './NotebookPaper';
import { SketchButton } from './SketchButton';

type PageTurnBackFaceProps = {
  onTurnBack: () => void;
};

export function PageTurnBackFace({ onTurnBack }: PageTurnBackFaceProps) {
  return (
    <div className="page-turn-back-face">
      <NotebookPaper variant="left" />
      <NotebookDoodles variant="left" />
      <div className="page-turn-back-face__action">
        <SketchButton onClick={onTurnBack}>
          <span aria-hidden="true">←</span>
          Letter
        </SketchButton>
      </div>
    </div>
  );
}
