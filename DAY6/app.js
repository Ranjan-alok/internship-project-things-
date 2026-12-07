
import { fetchCharacters } from "./api.js";
import { validateSearchInput } from "./validation.js";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const cardContainer = document.getElementById("cardContainer");
const status = document.getElementById("status");

function showStatus(message, type = "") {
    status.textContent = message;
    status.className = type;
}

function displayCharacters(characters) {

    cardContainer.replaceChildren();

    if (characters.length === 0) {
        showStatus("No characters found.", "error");
        return;
    }

    const fragment = document.createDocumentFragment();

    characters.forEach(character => {

        const card = document.createElement("article");
        card.className = "card";

        const image = document.createElement("img");
        image.src = character.image;
        image.alt = character.name;
        image.loading = "lazy";

        const name = document.createElement("h3");
        name.textContent = character.name;

        const species = document.createElement("p");
        species.textContent = `Species: ${character.species}`;

        const characterStatus = document.createElement("p");
        characterStatus.textContent = `Status: ${character.status}`;

        const location = document.createElement("p");
        location.textContent =
            `Location: ${character.location.name}`;

        card.append(
            image,
            name,
            species,
            characterStatus,
            location
        );

        fragment.appendChild(card);
    });

    cardContainer.appendChild(fragment);

    showStatus(
        `${characters.length} characters loaded successfully.`,
        "success"
    );
}

async function loadCharacters(search = "") {

    showStatus("Loading data...");

    searchBtn.disabled = true;

    try {
        const characters = await fetchCharacters(search);

        displayCharacters(characters);

    } catch (error) {

        cardContainer.replaceChildren();

        showStatus(
            "Unable to load data. Please check your internet connection.",
            "error"
        );

    } finally {
        searchBtn.disabled = false;
    }
}

searchBtn.addEventListener("click", async () => {

    const search = searchInput.value;

    const validation = validateSearchInput(search);

    if (!validation.valid) {
        showStatus(validation.message, "error");
        return;
    }

    await loadCharacters(search.trim());
});

resetBtn.addEventListener("click", () => {

    searchInput.value = "";

    loadCharacters();
});

// Load initial collection
loadCharacters();
