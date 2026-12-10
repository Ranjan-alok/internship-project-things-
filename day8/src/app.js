import { fetchCharacters } from "./api.js";
import { config } from "./config.js";
import {
  STORAGE_KEYS, loadPreferences, savePreferences,
  loadSearchDraft, saveSearchDraft, normalizeBookmarks
} from "./storage.js";
import { validateSearchInput } from "./validation.js";
import { showToast } from "./toast.js";

const $ = id => document.getElementById(id);
const elements = {
  search: $("searchInput"), status: $("statusFilter"),
  species: $("speciesFilter"), searchBtn: $("searchBtn"),
  resetBtn: $("resetBtn"), savedBtn: $("savedBtn"),
  cards: $("cardContainer"), loading: $("loadingContainer"),
  count: $("resultCount"), toast: $("toastContainer")
};

const preferences = loadPreferences();
let records = [];
let showingBookmarks = false;
let activeController = null;

elements.search.value = loadSearchDraft() || preferences.search;
elements.status.value = preferences.status;
elements.species.value = preferences.species;

function persist() {
  preferences.search = elements.search.value.trim();
  preferences.status = elements.status.value;
  preferences.species = elements.species.value;
  preferences.bookmarks = normalizeBookmarks(preferences.bookmarks);
  savePreferences(preferences);
}

function renderSkeletons() {
  elements.loading.replaceChildren();
  for (let i = 0; i < 6; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton";
    skeleton.setAttribute("aria-hidden", "true");
    elements.loading.append(skeleton);
  }
}
function clearSkeletons() { elements.loading.replaceChildren(); }

function makeCard(character) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.src = character.image;
  image.alt = `${character.name} portrait`;
  image.loading = "lazy";
  image.addEventListener("error", () => { image.hidden = true; }, { once: true });

  const title = document.createElement("h3");
  title.textContent = character.name;
  const details = document.createElement("p");
  details.textContent = `Species: ${character.species} · Status: ${character.status}`;
  const location = document.createElement("p");
  location.textContent = `Location: ${character.location?.name || "Unknown"}`;

  const bookmark = document.createElement("button");
  const isSaved = preferences.bookmarks.includes(character.id);
  bookmark.className = "bookmark-button";
  bookmark.type = "button";
  bookmark.textContent = isSaved ? "★ Saved" : "☆ Save";
  bookmark.setAttribute("aria-pressed", String(isSaved));
  bookmark.setAttribute("aria-label", `${isSaved ? "Remove" : "Add"} ${character.name} ${isSaved ? "from" : "to"} bookmarks`);
  bookmark.addEventListener("click", () => {
    const exists = preferences.bookmarks.includes(character.id);
    preferences.bookmarks = exists
      ? preferences.bookmarks.filter(id => id !== character.id)
      : [...preferences.bookmarks, character.id];
    persist();
    renderCards();
    showToast(exists ? "Bookmark removed." : "Bookmarked successfully.", "success");
  });

  card.append(image, title, details, location, bookmark);
  return card;
}

function getVisibleRecords() {
  const species = elements.species.value;
  let visible = records.filter(item => species === "all" || item.species === species);
  if (showingBookmarks) {
    visible = visible.filter(item => preferences.bookmarks.includes(item.id));
  }
  return visible;
}

function renderCards() {
  const visible = getVisibleRecords();
  elements.cards.replaceChildren();
  const fragment = document.createDocumentFragment();
  visible.forEach(item => fragment.append(makeCard(item)));
  elements.cards.append(fragment);
  elements.count.textContent = `${visible.length} result${visible.length === 1 ? "" : "s"}`;
  elements.savedBtn.textContent = showingBookmarks ? "Show All" : "Saved Items";
  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = showingBookmarks
      ? "No saved items match the current filters."
      : "No matching records found. Try changing your filters.";
    elements.cards.append(empty);
  }
}

async function loadRecords({ allowEmpty = false } = {}) {
  const validation = validateSearchInput(elements.search.value, { allowEmpty });
  if (!validation.valid) {
    showToast(validation.message, "error");
    elements.search.focus();
    return;
  }

  preferences.search = validation.value;
  persist();
  activeController?.abort();
  activeController = new AbortController();
  renderSkeletons();
  elements.searchBtn.disabled = true;

  try {
    records = await fetchCharacters({
      search: validation.value,
      status: elements.status.value,
      signal: activeController.signal
    });
    // Build species options from the current API response without losing selection.
    const currentSpecies = elements.species.value;
    const speciesList = [...new Set(records.map(item => item.species).filter(Boolean))].sort();
    elements.species.replaceChildren(new Option("All species", "all"));
    speciesList.forEach(species => elements.species.add(new Option(species, species)));
    elements.species.value = speciesList.includes(currentSpecies) ? currentSpecies : "all";
    persist();
    renderCards();
    showToast(`${records.length} record(s) loaded.`, "success");
  } catch (error) {
    if (error.name !== "AbortError") {
      records = [];
      elements.cards.replaceChildren();
      showToast("Could not load records. Check your connection and try again.", "error");
      console.error(error);
    }
  } finally {
    clearSkeletons();
    elements.searchBtn.disabled = false;
  }
}

elements.search.addEventListener("input", () => {
  saveSearchDraft(elements.search.value);
});
elements.search.addEventListener("keydown", event => {
  if (event.key === "Enter") loadRecords();
});
elements.searchBtn.addEventListener("click", loadRecords);
elements.status.addEventListener("change", () => {
  showingBookmarks = false;
  persist();
  loadRecords({ allowEmpty: true });
});
elements.species.addEventListener("change", () => {
  showingBookmarks = false;
  persist();
  renderCards();
});
elements.savedBtn.addEventListener("click", () => {
  showingBookmarks = !showingBookmarks;
  renderCards();
});
elements.resetBtn.addEventListener("click", () => {
  elements.search.value = "";
  elements.status.value = "all";
  elements.species.value = "all";
  showingBookmarks = false;
  preferences.search = "";
  preferences.status = "all";
  preferences.species = "all";
  saveSearchDraft("");
  persist();
  loadRecords({ allowEmpty: true });
});

window.addEventListener("storage", event => {
  if (event.key === STORAGE_KEYS.bookmarks || event.key === null) {
    preferences.bookmarks = loadPreferences().bookmarks;
    renderCards();
  }
});

loadRecords({ allowEmpty: true });
