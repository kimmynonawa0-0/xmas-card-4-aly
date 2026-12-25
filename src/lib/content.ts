import { loadJSON, saveJSON } from './storage';

export type CardContent = {
  coverTitle: string;
  coverSubtitle: string;
  insideTitle: string;
  insideDate: string;
  letter: string;
  letterSignature: string;
  wallTitle: string;
};

export const contentStorageKey = 'xmas-notebook-card-content-v4';

export const defaultCardContent: CardContent = {
  coverTitle: 'Merry Christmas, Aly',
  coverSubtitle: 'A little notebook for you',
  insideTitle: 'KIMCHI',
  insideDate: '12-25-2026',
  letter:
    'mery christmas alyyyyyy, i just wanna say im very grateful kz nakilala kita; i hope all ur wishes may come true— kz ako, dumating kana ehehe.\n\n' +
    'I know Christmas isn’t the same as before — did the essence of Christmas change, or did we? Whatever you’re going athrough this season, just know na andito lang ako for u, wiling to listen. sana masurvive natin tong taon, at next year.\n\n' +
    'im so proud of u alyyyy, sana masurvive natin tong long distance para makasama na kita in person — i will work hard sa pag study para maging successfull ako in the future para makapunta narin jan sa australia tapos makiss ka mwehehe.',
  letterSignature: '-miko',
  wallTitle: 'FREEDOM WALL',
};

export function loadCardContent(): CardContent {
  const saved = loadJSON<Partial<CardContent>>(contentStorageKey, {});
  return { ...defaultCardContent, ...saved };
}

export function saveCardContent(content: CardContent): void {
  saveJSON(contentStorageKey, content);
}
