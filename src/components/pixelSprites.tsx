import type { ReactNode } from 'react';

export type PixelSpriteData = {
  rows: string[];
  palette: Record<string, string>;
};

export const PIXEL_COLORS = {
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

export const SANTA: PixelSpriteData = {
  palette: {
    r: PIXEL_COLORS.red,
    w: PIXEL_COLORS.white,
    s: PIXEL_COLORS.skin,
    k: PIXEL_COLORS.ink,
    y: PIXEL_COLORS.gold,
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

export const REINDEER: PixelSpriteData = {
  palette: {
    t: PIXEL_COLORS.tan,
    b: PIXEL_COLORS.brown,
    B: PIXEL_COLORS.darkBrown,
    l: PIXEL_COLORS.light,
    r: PIXEL_COLORS.red,
    k: PIXEL_COLORS.ink,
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

export const SNOWMAN: PixelSpriteData = {
  palette: {
    k: PIXEL_COLORS.ink,
    w: PIXEL_COLORS.white,
    o: PIXEL_COLORS.orange,
    r: PIXEL_COLORS.red,
    b: PIXEL_COLORS.brown,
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

export const TREE: PixelSpriteData = {
  palette: {
    y: PIXEL_COLORS.gold,
    g: PIXEL_COLORS.green,
    r: PIXEL_COLORS.red,
    b: PIXEL_COLORS.brown,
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

export const GIFT: PixelSpriteData = {
  palette: {
    y: PIXEL_COLORS.gold,
    r: PIXEL_COLORS.red,
    R: PIXEL_COLORS.darkRed,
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

export const CANDY_CANE: PixelSpriteData = {
  palette: {
    r: PIXEL_COLORS.red,
    w: PIXEL_COLORS.white,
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

export const STOCKING: PixelSpriteData = {
  palette: {
    w: PIXEL_COLORS.white,
    r: PIXEL_COLORS.red,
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

export const BAUBLE: PixelSpriteData = {
  palette: {
    y: PIXEL_COLORS.gold,
    P: PIXEL_COLORS.rose,
    w: PIXEL_COLORS.white,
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

export const BELL: PixelSpriteData = {
  palette: {
    Y: PIXEL_COLORS.darkGold,
    y: PIXEL_COLORS.gold,
    w: PIXEL_COLORS.white,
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

export const GINGERBREAD: PixelSpriteData = {
  palette: {
    t: PIXEL_COLORS.tan,
    b: PIXEL_COLORS.darkBrown,
    k: PIXEL_COLORS.ink,
    w: PIXEL_COLORS.white,
    r: PIXEL_COLORS.red,
  },
  rows: [
    '...ttt...',
    '..ttttt..',
    '..tktkt..',
    '..ttttt..',
    '..twwwt..',
    'ttttttttt',
    '.ttttttt.',
    '.ttrtrtt.',
    '..ttttt..',
    '..tt.tt..',
    '..tt.tt..',
    '..bb.bb..',
  ],
};

export const STAR: PixelSpriteData = {
  palette: {
    y: PIXEL_COLORS.gold,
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

export const SNOWFLAKE: PixelSpriteData = {
  palette: {
    c: PIXEL_COLORS.ice,
    w: PIXEL_COLORS.white,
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

export const SPRITES: Array<{ name: string; data: PixelSpriteData }> = [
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

export function getSpriteWidth(sprite: PixelSpriteData): number {
  return sprite.rows.reduce((max, row) => Math.max(max, row.length), 0);
}

export function buildRects(sprite: PixelSpriteData): ReactNode[] {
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

export function PixelSvg({ sprite }: { sprite: PixelSpriteData }) {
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
