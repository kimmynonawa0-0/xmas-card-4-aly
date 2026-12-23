import { describe, expect, it } from 'vitest';
import {
  canAddWallNote,
  createWallNote,
  loadWallNotes,
  maxWallNoteLength,
  saveWallNotes,
  validateWallNote,
  wallStorageKey,
  type WallNote,
} from './wall';

function makeNote(overrides: Partial<WallNote> = {}): WallNote {
  return {
    id: crypto.randomUUID(),
    text: 'Merry Christmas',
    createdAt: new Date().toISOString(),
    color: '#fff3bf',
    ...overrides,
  };
}

describe('wall note validation', () => {
  it('rejects empty notes', () => {
    expect(validateWallNote('   ', [])).toBe('Write something first.');
  });

  it('rejects notes that are too long', () => {
    const text = 'a'.repeat(maxWallNoteLength + 1);
    expect(validateWallNote(text, [])).toBe(`Keep it to ${maxWallNoteLength} characters.`);
  });

  it('rejects duplicate notes', () => {
    const existing = [makeNote({ text: 'Merry Christmas' })];
    expect(validateWallNote(' merry christmas ', existing)).toBe('That note is already pinned.');
  });

  it('accepts a fresh note', () => {
    expect(validateWallNote('A fresh note', [])).toBeNull();
  });
});

describe('wall note rate limiting', () => {
  it('allows notes when the recent count is below the limit', () => {
    const notes = [
      makeNote({ createdAt: new Date(Date.now() - 10_000).toISOString() }),
      makeNote({ createdAt: new Date(Date.now() - 20_000).toISOString() }),
    ];

    expect(canAddWallNote(notes)).toBe(true);
  });

  it('blocks notes when the recent count reaches the limit', () => {
    const notes = [
      makeNote({ createdAt: new Date(Date.now() - 10_000).toISOString() }),
      makeNote({ createdAt: new Date(Date.now() - 20_000).toISOString() }),
      makeNote({ createdAt: new Date(Date.now() - 30_000).toISOString() }),
    ];

    expect(canAddWallNote(notes)).toBe(false);
  });
});

describe('wall note persistence', () => {
  it('saves and reloads notes', () => {
    const note = createWallNote('Persisted note');
    saveWallNotes([note]);

    const loaded = loadWallNotes();
    expect(loaded).toHaveLength(1);
    expect(loaded[0]?.text).toBe('Persisted note');

    localStorage.removeItem(wallStorageKey);
  });
});
