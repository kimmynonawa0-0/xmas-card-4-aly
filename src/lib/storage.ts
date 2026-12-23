const memoryStore = new Map<string, string>();

function getStore(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadJSON<T>(key: string, fallback: T): T {
  const store = getStore();
  const raw = store ? store.getItem(key) : memoryStore.get(key);

  if (!raw) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw) as T;
    return parsed;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  const store = getStore();
  const raw = JSON.stringify(value);

  if (store) {
    try {
      store.setItem(key, raw);
    } catch {
      memoryStore.set(key, raw);
    }
    return;
  }

  memoryStore.set(key, raw);
}

export function removeKey(key: string): void {
  const store = getStore();

  if (store) {
    try {
      store.removeItem(key);
    } catch {
      // Ignore storage failures.
    }
    return;
  }

  memoryStore.delete(key);
}
