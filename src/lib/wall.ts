import { loadJSON, saveJSON } from './storage';

export type WallNote = {
  id: string;
  text: string;
  createdAt: string;
  color: string;
};

export type AddWallNoteResult = string | null;

export const wallStorageKey = 'xmas-notebook-wall-notes-v1';
export const maxWallNoteLength = 280;
export const wallNoteRateLimitMs = 60_000;
export const wallNoteRateLimitCount = 3;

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

export function loadWallNotes(): WallNote[] {
  const notes = loadJSON<WallNote[]>(wallStorageKey, []);
  return notes
    .filter((note) => typeof note?.id === 'string' && typeof note?.text === 'string')
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function saveWallNotes(notes: WallNote[]): void {
  saveJSON(wallStorageKey, notes);
}

export function validateWallNote(text: string, existingNotes: WallNote[]): AddWallNoteResult {
  const value = text.trim().replace(/[\u200b-\u200f\uFEFF]/g, '');

  if (!value) {
    return 'Write something first.';
  }

  if (value.length > maxWallNoteLength) {
    return `Keep it to ${maxWallNoteLength} characters.`;
  }

  const duplicate = existingNotes.some(
    (note) => note.text.trim().toLowerCase() === value.toLowerCase(),
  );

  if (duplicate) {
    return 'That note is already pinned.';
  }

  return null;
}

export function canAddWallNote(notes: WallNote[]): boolean {
  const now = Date.now();
  const recentCount = notes.filter((note) => now - Date.parse(note.createdAt) < wallNoteRateLimitMs).length;
  return recentCount < wallNoteRateLimitCount;
}
