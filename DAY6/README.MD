
# Library Management System

## Project Overview

A Library Management System demonstrating
asynchronous JavaScript API operations.

It fetches external public API data and displays
the results in responsive cards.

## Technologies

- HTML
- CSS
- JavaScript ES Modules
- Fetch API
- Async/Await
- Node.js Test Runner
- Rick and Morty Public API

## Features

- Fetch external API data asynchronously.
- Display information in cards.
- Search characters by name.
- Validate user input.
- Handle API errors.
- Display loading messages.
- Responsive design.
- Edge-case testing.

## Installation

1. Install Node.js.
2. Open the project folder.
3. Run:

   npm install

4. Start the application:

   npm start

5. Open the local URL provided by the server.

## Run Tests

npm test

## Edge Cases Tested

1. Empty input.
2. Whitespace input.
3. Very large input.
4. Wrong-type number input.
5. Wrong-type object input.
6. Valid input.
7. Maximum allowed input length.

## External API

https://rickandmortyapi.com/api/character

## Error Handling

- Invalid input is rejected.
- HTTP 404 returns an empty list.
- Other HTTP errors are handled.
- Network errors display a friendly message.
- Invalid API response structures are rejected.

## Design Notes

- Responsive CSS grid layout.
- Separate API, validation and UI modules.
- Async/await for asynchronous operations.
- DOM textContent used for safe text rendering.
- DocumentFragment improves batch rendering.

## Future Improvements

- Add book inventory.
- Add issue and return book features.
- Add user login.
- Add local storage or database.
- Add book search and filtering.
