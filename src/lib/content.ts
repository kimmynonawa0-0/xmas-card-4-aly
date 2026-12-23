import { loadJSON, saveJSON } from './storage';

export type CardContent = {
  coverTitle: string;
  coverSubtitle: string;
  insideTitle: string;
  insideDate: string;
  letter: string;
  wallTitle: string;
  wallHint: string;
};

export const contentStorageKey = 'xmas-notebook-card-content-v1';

export const defaultCardContent: CardContent = {
  coverTitle: 'Merry Christmas',
  coverSubtitle: 'A little notebook for you',
  insideTitle: 'KIMCHI',
  insideDate: '12-25-2025',
  letter:
    "They say Christmas is the season of giving; that’s why I made this cute card for you. I know Christmas isn’t the same as before — did the essence of Christmas change, or did we? Whatever you’re going through this season, just know that you are being seen, appreciated, and admired. May your wishes come true.",
  wallTitle: 'FREEDOM WALL',
  wallHint: 'Press the little tab to open the wall.',
};

export function loadCardContent(): CardContent {
  const saved = loadJSON<Partial<CardContent>>(contentStorageKey, {});
  return { ...defaultCardContent, ...saved };
}

export function saveCardContent(content: CardContent): void {
  saveJSON(contentStorageKey, content);
}
