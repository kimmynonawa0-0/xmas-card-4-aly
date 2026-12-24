import { describe, expect, it } from 'vitest';
import {
  canAddWallNote,
  createWallNote,
  formatWallNoteDate,
  loadWallNotes,
  maxWallAuthorLength,
  maxWallNoteLength,
  saveWallNotes,
  validateWallNote,
  wallStorageKey,
  type WallNote,
} from './wall';

function makeNote(overrides: Partial<WallNote> = {}): WallNote {
  return {
    id: crypto.randomUUID(),
    name: 'Alex',
    text: 'Merry Christmas',
    createdAt: new Date().toISOString(),
    color: '#fff3bf',
    ...overrides,
  };
}

describe('wall note validation', () => {
  it('rejects empty names', () => {
    expect(validateWallNote('   ', 'Merry Christmas', [])).toBe('Please add your name.');
  });

  it('rejects names that are too long', () => {
    const name = 'a'.repeat(maxWallAuthorLength + 1);
    expect(validateWallNote(name, 'Hello', [])).toBe(
      `Keep your name to ${maxWallAuthorLength} characters.`,
    );
  });

  it('rejects empty messages', () => {
    expect(validateWallNote('Alex', '   ', [])).toBe('Write something first.');
  });

  it('rejects messages that are too long', () => {
    const text = 'a'.repeat(maxWallNoteLength + 1);
    expect(validateWallNote('Alex', text, [])).toBe(
      `Keep it to ${maxWallNoteLength} characters.`,
    );
  });

  it('rejects duplicate messages from the same author', () => {
    const existing = [makeNote({ name: 'Alex', text: 'Merry Christmas' })];
    expect(validateWallNote(' alex ', ' merry christmas ', existing)).toBe(
      'That note is already on the wall.',
    );
  });

  it('accepts a fresh note', () => {
    expect(validateWallNote('Alex', 'A fresh note', [])).toBeNull();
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
  it('saves and reloads notes with author names', () => {
    const note = createWallNote('Alex', 'Persisted note');
    saveWallNotes([note]);

    const loaded = loadWallNotes();
    expect(loaded).toHaveLength(1);
    expect(loaded[0]?.name).toBe('Alex');
    expect(loaded[0]?.text).toBe('Persisted note');

    localStorage.removeItem(wallStorageKey);
  });
});

describe('wall note dates', () => {
  it('formats a readable date', () => {
    const value = '2026-12-25T01:00:00.000Z';
    const formatted = formatWallNoteDate(value);

    expect(formatted).toMatch(/Dec/);
    expect(formatted).toMatch(/25/);
    expect(formatted).toMatch(/2026/);
  });

  it('handles invalid dates gracefully', () => {
    expect(formatWallNoteDate('not-a-date')).toBe('Unknown date');
  });
});
