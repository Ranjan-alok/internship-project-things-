import { config } from "./config.js";

export function validateSearchInput(value, { allowEmpty = false } = {}) {
  if (typeof value !== "string") {
    return { valid: false, message: "Search must be text." };
  }
  const normalized = value.trim();
  if (!normalized && !allowEmpty) {
    return { valid: false, message: "Enter a name to search." };
  }
  if (normalized.length > config.maxSearchLength) {
    return { valid: false, message: `Search must be ${config.maxSearchLength} characters or fewer.` };
  }
  return { valid: true, value: normalized };
}
