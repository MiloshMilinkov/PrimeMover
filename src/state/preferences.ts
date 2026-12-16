import type { StateStorage } from 'zustand/middleware';

/** Storage may be unavailable, read-only or full. Keep the in-memory store usable. */
export function preferenceStorage(): StateStorage {
  let last: string | null = null;
  return {
    getItem(key) {
      try {
        last = localStorage.getItem(key);
        return last;
      } catch {
        return null;
      }
    },
    setItem(key, value) {
      // Viewer updates (including hover) usually leave the saved preferences unchanged.
      if (value === last) return;
      try {
        localStorage.setItem(key, value);
        last = value;
      } catch {
        // The change still applies to this tab.
      }
    },
    removeItem(key) {
      last = null;
      try {
        localStorage.removeItem(key);
      } catch {
        // Private browsing can deny all storage access.
      }
    },
  };
}

export function savedChoice<T extends string>(saved: unknown, key: string, choices: readonly T[], fallback: T): T {
  const value = saved && typeof saved === 'object' ? Reflect.get(saved, key) : undefined;
  return choices.find((choice) => choice === value) ?? fallback;
}
