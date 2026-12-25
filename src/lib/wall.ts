import { loadJSON, saveJSON } from './storage';

export type WallNote = {
  id: string;
  name: string;
  text: string;
  createdAt: string;
  color: string;
};

export type AddWallNoteResult = string | null;

export const wallStorageKey = 'xmas-notebook-wall-notes-v1';
export const wallPostLogStorageKey = 'xmas-notebook-wall-post-log-v1';
export const maxWallNoteLength = 1000;
export const maxWallAuthorLength = 40;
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

export function createWallNote(name: string, text: string): WallNote {
  const id =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  return {
    id,
    name: name.trim(),
    text: text.trim(),
    createdAt: new Date().toISOString(),
    color: pickNoteColor(),
  };
}

export function loadWallNotes(): WallNote[] {
  const notes = loadJSON<WallNote[]>(wallStorageKey, []);
  return notes
    .filter(
      (note) =>
        typeof note?.id === 'string' &&
        typeof note?.name === 'string' &&
        typeof note?.text === 'string',
    )
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
}

export function saveWallNotes(notes: WallNote[]): void {
  saveJSON(wallStorageKey, notes);
}

export function validateWallNote(
  name: string,
  text: string,
  existingNotes: WallNote[],
): AddWallNoteResult {
  const author = name.trim().replace(/[\u200b-\u200f\uFEFF]/g, '');
  const value = text.trim().replace(/[\u200b-\u200f\uFEFF]/g, '');

  if (!author) {
    return 'Please add your name.';
  }

  if (author.length > maxWallAuthorLength) {
    return `Keep your name to ${maxWallAuthorLength} characters.`;
  }

  if (!value) {
    return 'Write something first.';
  }

  if (value.length > maxWallNoteLength) {
    return `Keep it to ${maxWallNoteLength} characters.`;
  }

  const duplicate = existingNotes.some(
    (note) =>
      note.name.trim().toLowerCase() === author.toLowerCase() &&
      note.text.trim().toLowerCase() === value.toLowerCase(),
  );

  if (duplicate) {
    return 'That note is already on the wall.';
  }

  return null;
}

export function canPostWallNote(now = Date.now()): boolean {
  return loadWallPostLog(now).length < wallNoteRateLimitCount;
}

export function recordWallPost(now = Date.now()): void {
  saveJSON(wallPostLogStorageKey, [...loadWallPostLog(now), now]);
}

export function loadWallPostLog(now = Date.now()): number[] {
  const raw = loadJSON<unknown>(wallPostLogStorageKey, []);
  const entries = Array.isArray(raw) ? raw : [];
  return entries.filter(
    (entry): entry is number =>
      typeof entry === 'number' &&
      Number.isFinite(entry) &&
      now - entry >= 0 &&
      now - entry < wallNoteRateLimitMs,
  );
}

export function formatWallNoteDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }

  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
