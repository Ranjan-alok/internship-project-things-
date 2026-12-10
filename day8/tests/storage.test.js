import test from "node:test";
import assert from "node:assert/strict";
import {
  STORAGE_KEYS, readString, writeString, readJson, writeJson,
  loadPreferences, savePreferences, normalizeBookmarks,
  saveSearchDraft, loadSearchDraft
} from "../src/storage.js";

function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
    data
  };
}

test("preferences persist filters, search, and unique bookmarks", () => {
  const storage = fakeStorage();
  savePreferences({ search: "  Alice ", status: "alive", species: "Human", bookmarks: [1, 2, 2, -1, "3"] }, storage);
  assert.deepEqual(loadPreferences(storage), {
    search: "  Alice ", status: "alive", species: "Human", bookmarks: [1, 2]
  });
});

test("invalid status falls back to all", () => {
  const storage = fakeStorage({ [STORAGE_KEYS.status]: "admin" });
  assert.equal(loadPreferences(storage).status, "all");
});

test("malformed JSON safely falls back", () => {
  const storage = fakeStorage({ [STORAGE_KEYS.bookmarks]: "{broken" });
  assert.deepEqual(readJson(STORAGE_KEYS.bookmarks, [], storage), []);
  assert.deepEqual(loadPreferences(storage).bookmarks, []);
});

test("bookmark normalization rejects invalid ids and duplicates", () => {
  assert.deepEqual(normalizeBookmarks([3, 3, 0, -4, "5", 2.5, NaN]), [3]);
});

test("session draft is stored and restored independently", () => {
  const session = fakeStorage();
  saveSearchDraft("unfinished query", session);
  assert.equal(loadSearchDraft(session), "unfinished query");
});

test("storage write failures are handled without throwing", () => {
  const broken = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("quota"); } };
  assert.equal(readString("x", "fallback", broken), "fallback");
  assert.equal(writeString("x", "value", broken), false);
  assert.equal(writeJson("x", { a: 1 }, broken), false);
});

test("empty and missing values use fallback", () => {
  const storage = fakeStorage();
  assert.equal(readString("missing", "default", storage), "default");
  assert.equal(readString("empty", "", storage), "");
});
