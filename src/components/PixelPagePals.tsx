import {
  CANDY_CANE,
  GIFT,
  GINGERBREAD,
  PixelSvg,
  SNOWFLAKE,
  SNOWMAN,
} from './pixelSprites';

const PAGE_PALS = [
  { name: 'snowman', sprite: SNOWMAN },
  { name: 'gingerbread', sprite: GINGERBREAD },
  { name: 'gift-a', sprite: GIFT },
  { name: 'gift-b', sprite: GIFT },
  { name: 'candy-cane', sprite: CANDY_CANE },
  { name: 'snowflake-a', sprite: SNOWFLAKE },
  { name: 'snowflake-b', sprite: SNOWFLAKE },
  { name: 'snowflake-c', sprite: SNOWFLAKE },
] as const;

/**
 * Tiny pixel-art Christmas pals tucked around the tree page. Purely
 * decorative, so the whole layer stays out of the accessibility tree.
 */
export function PixelPagePals() {
  return (
    <div className="pixel-page-pals" aria-hidden="true">
      {PAGE_PALS.map(({ name, sprite }) => (
        <span
          key={name}
          className={`pixel-page-pal pixel-page-pal--${name}`}
          data-pixel-pal={name}
        >
          <PixelSvg sprite={sprite} />
        </span>
      ))}
    </div>
  );
}
