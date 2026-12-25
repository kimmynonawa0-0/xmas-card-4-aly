import type { ReactNode } from 'react';

type PixelSpriteData = {
  rows: string[];
  palette: Record<string, string>;
};

const COLORS = {
  red: '#d94b43',
  darkRed: '#a8322c',
  white: '#fffaf0',
  skin: '#f4c7a1',
  ink: '#241f18',
  pink: '#f4a6b8',
  rose: '#e56c96',
  gold: '#f2d35e',
  darkGold: '#c99a2e',
  orange: '#ef8f35',
  green: '#3d8b58',
  brown: '#8a5a34',
  darkBrown: '#5e3a1e',
  tan: '#c89b6a',
  light: '#e8c9a0',
  ice: '#bfe3f5',
};

const SANTA: PixelSpriteData = {
  palette: {
    r: COLORS.red,
    w: COLORS.white,
    s: COLORS.skin,
    k: COLORS.ink,
    y: COLORS.gold,
  },
  rows: [
    '............ww',
    '...........rrr',
    '..........rrrr',
    '.........rrrrr',
    '........rrrrrr',
    '.......rrrrrrr',
    '.wwwwwwwwwwww.',
    '.wssssssssssw.',
    '.wskssssssksw.',
    '..ssssssssss..',
    '..swwwwwwwws..',
    '..wwwwwwwwww..',
    '..wwwwwwwwww..',
    '...wwwwwwww...',
    '....rrrrrr....',
    '..rrrrrrrrrr..',
    '.rrrrrrrrrrrr.',
    '.kkkkkyykkkkk.',
    '.rrrrrrrrrrrr.',
    '..kkkk..kkkk..',
  ],
};

const REINDEER: PixelSpriteData = {
  palette: {
    t: COLORS.tan,
    b: COLORS.brown,
    B: COLORS.darkBrown,
    l: COLORS.light,
    r: COLORS.red,
    k: COLORS.ink,
  },
  rows: [
    '.t........t.',
    '.tt......tt.',
    '..tt....tt..',
    '..tt....tt..',
    '...tttttt...',
    '..bbbbbbbb..',
    '.bbbbbbbbbb.',
    '.bbkbbbbkbb.',
    '.bbbbbbbbbb.',
    '.lbbbrrbbbl.',
    '..bbbbbbbb..',
    '.bbbbbbbbbb.',
    '..bb....bb..',
    '..BB....BB..',
  ],
};

const SNOWMAN: PixelSpriteData = {
  palette: {
    k: COLORS.ink,
    w: COLORS.white,
    o: COLORS.orange,
    r: COLORS.red,
    b: COLORS.brown,
  },
  rows: [
    '...kkkkkk...',
    '...kkkkkk...',
    '..kkkkkkkk..',
    '...wwwwww...',
    '..wwwwwwww..',
    '..wwkwwkww..',
    '..wwwoowww..',
    '..wwwwwwww..',
    '..rrrrrrrr..',
    '.rwwwwwwwwr.',
    'b.wwwwwwww.b',
    'bbwwwkkwwwbb',
    '.wwwwwwwwww.',
    '.wwwwkkwwww.',
    '.wwwwwwwwww.',
    '..wwwwwwww..',
  ],
};

const TREE: PixelSpriteData = {
  palette: {
    y: COLORS.gold,
    g: COLORS.green,
    r: COLORS.red,
    b: COLORS.brown,
  },
  rows: [
    '......y......',
    '.....yyy.....',
    '......g......',
    '.....ggg.....',
    '....ggggg....',
    '...ggggggg...',
    '..ggggggggg..',
    '.ggggggggggg.',
    '.gggrggggrgg.',
    '..ggggggggg..',
    '..ggggrgggg..',
    '.ggggggggggg.',
    'gggrgggggrggg',
    '.ggggggggggg.',
    '.....bbb.....',
    '.....bbb.....',
  ],
};

const GIFT: PixelSpriteData = {
  palette: {
    y: COLORS.gold,
    r: COLORS.red,
    R: COLORS.darkRed,
  },
  rows: [
    '..yyy.yyy..',
    '...yyyyy...',
    '....yyy....',
    '.rrrryrrrr.',
    '.rrrryrrrr.',
    '.rrrryrrrr.',
    '.RRRRyRRRR.',
    '.rrrryrrrr.',
    '.rrrryrrrr.',
    '.rrrryrrrr.',
    '.RRRRRRRRR.',
  ],
};

const CANDY_CANE: PixelSpriteData = {
  palette: {
    r: COLORS.red,
    w: COLORS.white,
  },
  rows: [
    '..wwrr..',
    '.wwrrww.',
    '.wr..wr.',
    '.rr..rr.',
    '.rw..rw.',
    '.....ww.',
    '.....wr.',
    '.....rr.',
    '.....rw.',
    '.....ww.',
    '.....wr.',
    '.....rr.',
    '.....rw.',
    '.....ww.',
  ],
};

const STOCKING: PixelSpriteData = {
  palette: {
    w: COLORS.white,
    r: COLORS.red,
  },
  rows: [
    '..wwwwwwww..',
    '..wwwwwwww..',
    '..rrrrrrrr..',
    '..rrrrrrrr..',
    '..rrrrrrrr..',
    '..rrrrrrrr..',
    '..rrrrrrrr..',
    '..rrrrrrrrr.',
    '.rrrrrrrrrr.',
    '.rrrrrrrrrr.',
    '.wwwwwwwwww.',
    '.wwwwwwwwww.',
    '..wwwwwwww..',
  ],
};

const BAUBLE: PixelSpriteData = {
  palette: {
    y: COLORS.gold,
    P: COLORS.rose,
    w: COLORS.white,
  },
  rows: [
    '...yyy...',
    '...yyy...',
    '..PPPPP..',
    '.PPwPPPP.',
    '.PwwPPPP.',
    'PPwwPPPPP',
    'PPPPPPPPP',
    'PPPPPPPPP',
    '.PPPPPPP.',
    '..PPPPP..',
    '...PPP...',
  ],
};

const BELL: PixelSpriteData = {
  palette: {
    Y: COLORS.darkGold,
    y: COLORS.gold,
    w: COLORS.white,
  },
  rows: [
    '....YYY....',
    '...yyyyy...',
    '..yyyyyyy..',
    '..ywyyyyy..',
    '.yyyyyyyyy.',
    '.yyyyyyyyy.',
    '.yyyyyyyyy.',
    'yyyyyyyyyyy',
    'YYYYYYYYYYY',
    '.....Y.....',
    '.....Y.....',
  ],
};

const STAR: PixelSpriteData = {
  palette: {
    y: COLORS.gold,
  },
  rows: [
    '....y....',
    '...yyy...',
    'yyyyyyyyy',
    '.yyyyyyy.',
    '..yyyyy..',
    '.yyy.yyy.',
    '.yy...yy.',
  ],
};

const SNOWFLAKE: PixelSpriteData = {
  palette: {
    c: COLORS.ice,
    w: COLORS.white,
  },
  rows: [
    '...c...',
    'c..c..c',
    '.c.c.c.',
    'cccwccc',
    '.c.c.c.',
    'c..c..c',
    '...c...',
  ],
};

const SPRITES: Array<{ name: string; data: PixelSpriteData }> = [
  { name: 'santa', data: SANTA },
  { name: 'reindeer', data: REINDEER },
  { name: 'snowman', data: SNOWMAN },
  { name: 'tree', data: TREE },
  { name: 'gift', data: GIFT },
  { name: 'stocking', data: STOCKING },
  { name: 'candy-cane', data: CANDY_CANE },
  { name: 'bauble', data: BAUBLE },
  { name: 'bell', data: BELL },
  { name: 'star', data: STAR },
];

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

function getSpriteWidth(sprite: PixelSpriteData): number {
  return sprite.rows.reduce((max, row) => Math.max(max, row.length), 0);
}

function buildRects(sprite: PixelSpriteData): ReactNode[] {
  const rects: ReactNode[] = [];

  sprite.rows.forEach((row, y) => {
    let x = 0;

    while (x < row.length) {
      const symbol = row[x];

      if (!symbol || symbol === '.') {
        x += 1;
        continue;
      }

      let run = 1;

      while (row[x + run] === symbol) {
        run += 1;
      }

      const fill = sprite.palette[symbol];

      if (fill) {
        rects.push(
          <rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={fill} />,
        );
      }

      x += run;
    }
  });

  return rects;
}

function PixelSvg({ sprite }: { sprite: PixelSpriteData }) {
  return (
    <svg
      viewBox={`0 0 ${getSpriteWidth(sprite)} ${sprite.rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {buildRects(sprite)}
    </svg>
  );
}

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
