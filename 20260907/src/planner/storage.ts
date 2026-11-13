import type { Store } from "./types";

const KEY = "time-planner-v1";

export const EMPTY_STORE: Store = { events: [], vacations: [], sleep: {} };

export function isStore(value: unknown): value is Store {
  if (!value || typeof value !== "object") return false;
  const store = value as Store;
  return Array.isArray(store.events) && Array.isArray(store.vacations) && !!store.sleep && typeof store.sleep === "object";
}

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY_STORE;
    const parsed: unknown = JSON.parse(raw);
    if (!isStore(parsed)) return EMPTY_STORE;
    return parsed;
  } catch {
    return EMPTY_STORE;
  }
}

export function saveStore(store: Store) {
  localStorage.setItem(KEY, JSON.stringify(store));
}
