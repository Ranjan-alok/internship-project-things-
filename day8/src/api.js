import { config } from "./config.js";

export async function fetchCharacters({ search = "", status = "all", signal } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("name", search);
  if (status !== "all") params.set("status", status);

  const url = `${config.apiBaseUrl}/character/?${params.toString()}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.requestTimeoutMs);

  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`API request failed (${response.status}).`);
    const payload = await response.json();
    if (!payload || !Array.isArray(payload.results)) {
      throw new Error("The API returned an unexpected response.");
    }
    return payload.results;
  } finally {
    clearTimeout(timeout);
  }
}
