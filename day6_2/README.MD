
# Library Management System

## Day 7: Aesthetic CSS Micro-effects

### Project Description

A modern Library Management System that demonstrates
asynchronous API fetching and aesthetic CSS animations.

The application retrieves external API data and
displays it through responsive cards.

### New Features

- Smooth card entrance animations.
- Hover elevation effects.
- Image zoom interactions.
- Loading skeleton shimmer effects.
- Animated toast notifications.
- Button hover and click effects.
- Input focus animations.
- Responsive toast panels.
- Reduced-motion accessibility support.

### Technologies

- HTML5
- CSS3
- JavaScript ES6
- Fetch API
- Async/Await
- Node.js Test Runner
- Rick and Morty API

### Input Validation

- Empty input rejection.
- Whitespace input rejection.
- Maximum input length: 100 characters.
- Wrong-type input rejection.
- Toast message maximum length: 300 characters.

### Testing

Run:

npm test

Test cases include:

1. Empty input.
2. Very large input.
3. Wrong-type input.
4. Whitespace input.
5. Valid input.
6. Empty toast message.
7. Invalid toast message types.

### Design Notes

- CSS transitions provide smooth interactions.
- Keyframes animate cards and toast panels.
- Skeleton loaders improve perceived loading performance.
- Reusable JavaScript modules keep code organized.
- Reduced-motion settings improve accessibility.

### Error Handling

- API failures show error toast messages.
- Invalid inputs are rejected.
- Empty API results display information messages.
- Outdated API responses are ignored.
- Toast messages are validated before display.

### Future Improvements

- Add book inventory management.
- Add book issue and return functionality.
- Add authentication.
- Add database integration.
- Add animated book categories.
