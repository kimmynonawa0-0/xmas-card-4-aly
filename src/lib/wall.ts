export type WallNote = {
  id: string;
  text: string;
  createdAt: string;
  color: string;
};

export const wallNoteColors = [
  '#ffe8a3',
  '#ffd6e0',
  '#d8f2c0',
  '#d3e8ff',
  '#f4d8f0',
  '#fff3bf',
];

let colorIndex = 0;

export function pickNoteColor(): string {
  const color = wallNoteColors[colorIndex % wallNoteColors.length];
  colorIndex += 1;
  return color;
}

export function createWallNote(text: string): WallNote {
  const id =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  return {
    id,
    text: text.trim(),
    createdAt: new Date().toISOString(),
    color: pickNoteColor(),
  };
}
