import { PixelSvg, SNOWFLAKE, SPRITES } from './pixelSprites';

type SnowflakePlacement = {
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
};

const SNOWFLAKES: SnowflakePlacement[] = [
  { left: '6%', top: '8%', size: '14px', delay: '-0.2s', duration: '2.6s' },
  { left: '14%', top: '28%', size: '10px', delay: '-0.9s', duration: '3.1s' },
  { left: '31%', top: '6%', size: '12px', delay: '-1.4s', duration: '2.8s' },
  { left: '48%', top: '10%', size: '9px', delay: '-0.6s', duration: '3.4s' },
  { left: '68%', top: '4%', size: '13px', delay: '-1.9s', duration: '2.7s' },
  { left: '88%', top: '10%', size: '11px', delay: '-0.4s', duration: '3.2s' },
  { left: '93%', top: '34%', size: '14px', delay: '-1.1s', duration: '2.9s' },
  { left: '4%', top: '58%', size: '12px', delay: '-1.7s', duration: '3.3s' },
  { left: '9%', top: '82%', size: '10px', delay: '-0.8s', duration: '2.5s' },
  { left: '35%', top: '94%', size: '11px', delay: '-1.5s', duration: '3s' },
  { left: '63%', top: '95%', size: '9px', delay: '-0.3s', duration: '2.7s' },
  { left: '88%', top: '88%', size: '13px', delay: '-2.1s', duration: '3.1s' },
];

type PixelChristmasProps = {
  dancing: boolean;
};

/**
 * Pixel-art Christmas crew waiting around the notebook. They stay still
 * while the song is quiet and break into a little dance once it plays.
 */
export function PixelChristmas({ dancing }: PixelChristmasProps) {
  return (
    <div
      className={`pixel-scene${dancing ? ' pixel-scene--dancing' : ''}`}
      data-dancing={dancing ? 'true' : 'false'}
      aria-hidden="true"
    >
      {SPRITES.map(({ name, data }) => (
        <span key={name} className={`pixel-sprite pixel-sprite--${name}`} data-sprite={name}>
          <PixelSvg sprite={data} />
        </span>
      ))}

      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="pixel-snowflake"
          data-sprite="snowflake"
          style={{
            left: flake.left,
            top: flake.top,
            width: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        >
          <PixelSvg sprite={SNOWFLAKE} />
        </span>
      ))}
    </div>
  );
}
