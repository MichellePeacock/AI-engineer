# Exercise 2: Build the core flow

20 minutes · individual or pairs

## User story

As a user, I want to enter something, see results from the API, and get a clear message when there's nothing to show.

## Brief

Copy the starter files into your project repo. Adapt api.js, render.js and app.js to your API, so the core flow works: input, validation, request, render.

Get the MVP working before any styling.

## Acceptance criteria

- Code split into api.js, render.js and app.js using ES modules
- Input is validated before any request is sent
- A state object drives what the page shows
- Loading, success, empty and error states all work
- API data is rendered with textContent

## Suggested steps

1. Copy the starter into your project repo
2. Point getJSON at your API's endpoint
3. Adapt renderResults to your API's data shape
4. Handle the four states in render
5. Test each state, then commit

## Files

- `index.html`: loads `js/app.js` as a module
- `js/api.js`: `getJSON` with error handling
- `js/render.js`: turns state into elements
- `js/app.js`: state and events

The starter searches JSONPlaceholder posts by user id (1 to 10). Run it first, then adapt it to your API.
