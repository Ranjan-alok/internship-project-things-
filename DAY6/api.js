
const API_URL = "https://rickandmortyapi.com/api/character";

export async function fetchCharacters(search = "") {

    const params = new URLSearchParams();

    if (search) {
        params.set("name", search);
    }

    const url = params.toString()
        ? `${API_URL}?${params}`
        : API_URL;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                return [];
            }

            throw new Error(
                `API Error: ${response.status}`
            );
        }

        const data = await response.json();

        if (!Array.isArray(data.results)) {
            throw new Error("Invalid API response.");
        }

        return data.results;

    } catch (error) {
        console.error("Fetch failed:", error);
        throw error;
    }
}
