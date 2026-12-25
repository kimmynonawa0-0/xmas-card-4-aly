import { loadJSON, saveJSON } from './storage';

export type NotebookViewState = {
  open: boolean;
  turned: boolean;
};

export const viewStateStorageKey = 'xmas-notebook-view-v1';

function normalize(value: Partial<NotebookViewState> | null | undefined): NotebookViewState {
  return {
    open: value?.open === true,
    turned: value?.turned === true,
  };
}

export function loadViewState(): NotebookViewState {
  return normalize(loadJSON<Partial<NotebookViewState>>(viewStateStorageKey, {}));
}

export function saveOpenState(open: boolean): void {
  saveJSON(viewStateStorageKey, { ...loadViewState(), open });
}

export function saveTurnedState(turned: boolean): void {
  saveJSON(viewStateStorageKey, { ...loadViewState(), turned });
}
