import { beforeEach, describe, expect, it } from 'vitest';
import {
  loadViewState,
  saveOpenState,
  saveTurnedState,
  viewStateStorageKey,
} from './viewState';

describe('viewState', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to the closed cover and the letter page', () => {
    expect(loadViewState()).toEqual({ open: false, turned: false });
  });

  it('remembers the open cover and the current page independently', () => {
    saveOpenState(true);
    saveTurnedState(true);
    expect(loadViewState()).toEqual({ open: true, turned: true });

    saveOpenState(false);
    expect(loadViewState()).toEqual({ open: false, turned: true });
  });

  it('ignores malformed stored values', () => {
    window.localStorage.setItem(viewStateStorageKey, JSON.stringify({ open: 'yes', turned: 1 }));
    expect(loadViewState()).toEqual({ open: false, turned: false });
  });
});
