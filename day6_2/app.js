
import { fetchCharacters } from "./api.js";

import { validateSearchInput }
    from "./validation.js";

import { showToast } from "./toast.js";

import {
    showLoading,
    hideLoading
} from "./loading.js";

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const resetBtn =
    document.getElementById("resetBtn");

const cardContainer =
    document.getElementById("cardContainer");

let requestId = 0;

function displayCharacters(characters) {

    cardContainer.replaceChildren();

    if (characters.length === 0) {
        showToast("No records found!", "info");
        return;
    }

    const fragment =
        document.createDocumentFragment();

    characters.forEach(character => {

        const card = document.createElement("article");
        card.className = "card";

        const image = document.createElement("img");
        image.src = character.image;
        image.alt = character.name;
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = character.name;

        const species = document.createElement("p");
        species.textContent =
            `Species: ${character.species}`;

        const status = document.createElement("p");
        status.textContent =
            `Status: ${character.status}`;

        const location = document.createElement("p");
        location.textContent =
            `Location: ${character.location.name}`;

        card.append(
            image,
            title,
            species,
            status,
            location
        );

        fragment.appendChild(card);
    });

    cardContainer.appendChild(fragment);

    showToast(
        `${characters.length} records loaded successfully!`,
        "success"
    );
}

async function loadCharacters(search = "") {

    const currentRequest = ++requestId;

    searchBtn.disabled = true;

    showLoading();

    try {

        const characters =
            await fetchCharacters(search);

        // Ignore outdated API responses.
        if (currentRequest !== requestId) return;

        displayCharacters(characters);

    } catch (error) {

        if (currentRequest !== requestId) return;

        cardContainer.replaceChildren();

        showToast(
            "Unable to fetch data. Try again!",
            "error"
        );

        console.error(error);

    } finally {

        if (currentRequest === requestId) {
            hideLoading();
            searchBtn.disabled = false;
        }
    }
}

searchBtn.addEventListener("click", () => {

    const value = searchInput.value;

    const validation =
        validateSearchInput(value);

    if (!validation.valid) {
        showToast(validation.message, "error");
        return;
    }

    loadCharacters(value.trim());
});

resetBtn.addEventListener("click", () => {

    searchInput.value = "";

    loadCharacters();
});

loadCharacters();
