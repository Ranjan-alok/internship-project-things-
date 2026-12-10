# Library Management System — State Persistence (Level 8)

A browser-based collection explorer demonstrating persistent filters, saved items, session-only form drafts, input validation, resilient storage handling, automated tests, and GitHub Actions CI.

## Features

- **localStorage:** saves search text, status/species filters, and bookmarked record IDs across browser restarts.
- **sessionStorage:** keeps the in-progress search draft for the current tab session.
- **Bookmarks:** save/remove items; IDs are deduplicated and validated before storage.
- **Filters:** status and species filters; saved filters are restored on reload.
- **Robust storage:** malformed JSON, blocked storage, quota errors, and invalid values fail safely.
- **API handling:** loading skeletons, empty states, timeout, cancellation, and friendly error notifications.
- **Accessibility:** labels, keyboard Enter-to-search, live result announcements, focus states, and reduced-motion support.
- **Responsive design:** mobile-first controls and touch-friendly buttons.

> Dataset note: the original starter project uses the Rick and Morty API as sample collection data. Replace `apiBaseUrl` and the record mapping in `src/api.js` / `src/app.js` when connecting a real books API.

## Requirements

- Node.js 20+
- npm
- Internet connection for the sample API

## Run locally

```bash
npm test
npx http-server . -p 5173
```

Open `http://localhost:5173`.

The app uses native ES modules. Do not open `index.html` using `file://`; use a local HTTP server.

## Configuration

Defaults live in `src/config.js`, not inside feature logic. Optional runtime overrides can be set before `src/app.js` loads:

```html
<script>
  window.APP_CONFIG = {
    apiBaseUrl: "https://your-api.example.com",
    maxSearchLength: 100,
    pageSize: 20,
    storagePrefix: "library-system",
    requestTimeoutMs: 10000
  };
</script>
```

Do not put API secrets in frontend configuration. Browser code is public.

## Persistence design

| Data | Storage | Lifetime |
|---|---|---|
| Search + status/species filters | localStorage | Across browser restarts |
| Bookmarked item IDs | localStorage | Across browser restarts |
| In-progress search draft | sessionStorage | Current tab session |

Storage keys are namespaced with `library-system:`. Clearing browser site data removes saved preferences. Storage is convenience persistence, not secure storage; do not store passwords or private information here.

## Tests

```bash
npm test
```

Tests cover valid/invalid input, length boundaries, filters, bookmark deduplication, malformed JSON, empty values, session drafts, and storage exceptions.

## GitHub Actions — tests on every push

The workflow at `.github/workflows/tests.yml` runs `npm test` on every push, pull request, and manual dispatch.

```bash
git add .
git commit -m "Add local and session storage persistence with CI tests"
git push
```

Then open the repository's **Actions** tab on GitHub to see the workflow result. Ensure the workflow file is committed to the GitHub repository.

## Design notes

- Keep persistence code in `src/storage.js` so UI components do not directly manipulate browser storage.
- Validate and normalize data both when reading and writing; localStorage can contain stale or manually edited values.
- Use localStorage for durable preferences and sessionStorage for temporary drafts.
- Never trust stored bookmark IDs or API responses without checking their shape.
- Keep configuration separate from application behavior.
- Use semantic controls and textContent rather than injecting API strings as HTML.

## Error handling and edge cases

- Storage disabled or blocked: app continues with defaults.
- Quota exceeded: writes return `false` instead of crashing.
- Invalid JSON: defaults are restored.
- Invalid bookmark IDs: removed; duplicates collapsed.
- Search empty / whitespace / wrong type / too long: rejected.
- API timeout, network failure, empty result, and cancelled request: handled without breaking the interface.

## Project structure

```text
.
├── .github/workflows/tests.yml
├── src/
│   ├── api.js
│   ├── app.js
│   ├── config.js
│   ├── storage.js
│   ├── toast.js
│   └── validation.js
├── tests/
│   ├── storage.test.js
│   └── validation.test.js
├── index.html
├── style.css
├── package.json
└── README.md
```
