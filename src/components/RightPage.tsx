import { PaperTexture } from './PaperTexture';
import { RoughBox } from './RoughBox';

export function RightPage() {
  return (
    <div className="right-page">
      <PaperTexture className="right-page__paper" />
      <header className="right-page__header">
        <h2 className="right-page__title">KIMCHI</h2>
        <span className="right-page__date">12-25-2025</span>
      </header>

      <RoughBox className="letter-box" rotate={-0.35}>
        <p className="letter-box__text">
          They say Christmas is the season of giving; that’s why I made this cute card for you. I know
          Christmas isn’t the same as before — did the essence of Christmas change, or did we? Whatever
          you’re going through this season, just know that you are being seen, appreciated, and admired.
          May your wishes come true.
        </p>
      </RoughBox>

      <RoughBox className="wall-box" rotate={0.3}>
        <h3 className="wall-box__title">FREEDOM WALL</h3>
        <p className="wall-box__hint">Press the little tab to open the wall.</p>
      </RoughBox>
    </div>
  );
}
