import { beforeEach, describe, expect, it } from 'vitest';
import {
  canPostWallNote,
  createWallNote,
  formatWallNoteDate,
  loadWallNotes,
  loadWallPostLog,
  maxWallAuthorLength,
  maxWallNoteLength,
  recordWallPost,
  saveWallNotes,
  validateWallNote,
  wallPostLogStorageKey,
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

  it('uses a 1000 character message limit', () => {
    expect(maxWallNoteLength).toBe(1000);
  });

  it('accepts messages at the length limit', () => {
    const text = 'a'.repeat(maxWallNoteLength);
    expect(validateWallNote('Alex', text, [])).toBeNull();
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
  beforeEach(() => {
    localStorage.clear();
  });

  it('allows notes when this browser has posted fewer than the limit', () => {
    const now = Date.now();
    recordWallPost(now - 20_000);
    recordWallPost(now - 10_000);

    expect(canPostWallNote(now)).toBe(true);
  });

  it('blocks notes when this browser reaches the limit', () => {
    const now = Date.now();
    recordWallPost(now - 30_000);
    recordWallPost(now - 20_000);
    recordWallPost(now - 10_000);

    expect(canPostWallNote(now)).toBe(false);
  });

  it('does not count other visitors notes from the shared feed', () => {
    const now = Date.now();
    const wall = [
      makeNote({ createdAt: new Date(now - 10_000).toISOString() }),
      makeNote({ createdAt: new Date(now - 20_000).toISOString() }),
      makeNote({ createdAt: new Date(now - 30_000).toISOString() }),
    ];

    expect(wall).toHaveLength(3);
    expect(canPostWallNote(now)).toBe(true);
  });

  it('forgets posts older than the rate limit window', () => {
    const now = Date.now();
    recordWallPost(now - 61_000);
    recordWallPost(now - 20_000);

    expect(loadWallPostLog(now)).toHaveLength(1);

    recordWallPost(now);
    expect(JSON.parse(localStorage.getItem(wallPostLogStorageKey) ?? '[]')).toHaveLength(2);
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
