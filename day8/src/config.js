// Keep application settings outside the feature logic.
// Override values by defining window.APP_CONFIG before loading app.js.
const defaults = {
  apiBaseUrl: "https://rickandmortyapi.com/api",
  maxSearchLength: 100,
  pageSize: 20,
  storagePrefix: "library-system",
  requestTimeoutMs: 10000
};

const external = typeof window !== "undefined" && window.APP_CONFIG
  ? window.APP_CONFIG
  : {};

export const config = Object.freeze({ ...defaults, ...external });
