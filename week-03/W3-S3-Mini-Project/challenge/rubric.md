# Week 3 rubric: Mini project, an API-powered app

Rubric checkpoint 1. Marked out of 100.

## Functionality: 25%

- Takes user input, fetches data from a public API, and displays the results
- Meets the MVP and acceptance criteria in PLAN.md
- Works on the live GitHub Pages site, not just locally

## JavaScript and API use: 20%

- `fetch` with `async` and `await`, with `response.ok` checked
- `try` and `catch` around requests
- Code split into modules with one job each (`api.js`, `render.js`, `app.js`)
- A state object, or an equally clear approach, drives what the page shows

## States and validation: 15%

- Input is validated before a request is sent, with clear messages
- Loading, success, empty and error states all work
- Rate limits and failed requests don't break the app

## Security: 10%

- All user input and API data rendered with `textContent` or equivalent: no `innerHTML` with untrusted data
- No keys or secrets in the repo or its history
- HTTPS used for every request

## Accessibility and responsiveness: 10%

- Labels, alt text and keyboard access
- Status messages announced with `aria-live`
- Works from 375px to desktop

## Planning and repository: 10%

- PLAN.md with user stories, wireframe, endpoints, sample response and MVP
- README with the live link, the API and instructions
- Meaningful commit history

## Demo and explain-it check: 10%

- Two-minute demo at the start of Week 4, Session 1
- Answers one question from the trainer about how the code works, clearly and correctly
