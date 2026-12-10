import { config } from "./config.js";

const prefix = config.storagePrefix;
export const STORAGE_KEYS = Object.freeze({
  search: `${prefix}:search`,
  status: `${prefix}:filter:status`,
  species: `${prefix}:filter:species`,
  bookmarks: `${prefix}:bookmarks`,
  searchDraft: `${prefix}:draft:search`
});

function getStorage(kind) {
  try {
    if (typeof window === "undefined") return null;
    return kind === "session" ? window.sessionStorage : window.localStorage;
  } catch {
    return null; // Storage can be blocked or unavailable in private contexts.
  }
}

export function readString(key, fallback = "", storage = getStorage("local")) {
  if (!storage) return fallback;
  try {
    const value = storage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

export function writeString(key, value, storage = getStorage("local")) {
  if (!storage) return false;
  try {
    storage.setItem(key, String(value));
    return true;
  } catch {
    return false; // Includes quota and security errors.
  }
}

export function readJson(key, fallback, storage = getStorage("local")) {
  const raw = readString(key, "", storage);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJson(key, value, storage = getStorage("local")) {
  try {
    return writeString(key, JSON.stringify(value), storage);
  } catch {
    return false;
  }
}

export function loadPreferences(storage = getStorage("local")) {
  const allowedStatuses = ["all", "alive", "dead", "unknown"];
  const status = readString(STORAGE_KEYS.status, "all", storage);
  return {
    search: readString(STORAGE_KEYS.search, "", storage),
    status: allowedStatuses.includes(status) ? status : "all",
    species: readString(STORAGE_KEYS.species, "all", storage),
    bookmarks: normalizeBookmarks(readJson(STORAGE_KEYS.bookmarks, [], storage))
  };
}

export function savePreferences(preferences, storage = getStorage("local")) {
  writeString(STORAGE_KEYS.search, preferences.search ?? "", storage);
  writeString(STORAGE_KEYS.status, preferences.status ?? "all", storage);
  writeString(STORAGE_KEYS.species, preferences.species ?? "all", storage);
  writeJson(STORAGE_KEYS.bookmarks, normalizeBookmarks(preferences.bookmarks), storage);
}

export function normalizeBookmarks(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(
    id => Number.isSafeInteger(id) && id > 0
  ))];
}

export function saveSearchDraft(value, storage = getStorage("session")) {
  return writeString(STORAGE_KEYS.searchDraft, value, storage);
}

export function loadSearchDraft(storage = getStorage("session")) {
  return readString(STORAGE_KEYS.searchDraft, "", storage);
}
