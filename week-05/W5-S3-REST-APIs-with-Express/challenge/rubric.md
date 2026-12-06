# Week 5 rubric: Full-stack notes app

Rubric checkpoint 2. Marked out of 100.

## API design and functionality: 25%

- Full CRUD at `/api/notes` with the correct methods and status codes (200, 201, 204, 400, 404)
- Consistent JSON responses, including errors
- The app is split into `app.js` and `server.js`, and uses `process.env.PORT`

## Validation and security: 15%

- Every POST and PUT is validated on the server with `validateNote`
- Only expected fields are saved; extra fields are ignored
- No stack traces or internal details are sent to the client
- No secrets in the repo; `.gitignore` covers `node_modules` and `.env`

## Testing: 20%

- Jest and Supertest tests for every route, including error cases
- Unit tests for `validateNote`, including the boundaries
- Tests use a temporary data file and never touch real data
- `npm test` passes on a fresh clone

## Front end: 15%

- Users can create, read, update and delete notes from the page
- Data from the API is rendered with `textContent`
- Loading and error states are shown, and validation errors from the API are displayed

## Deployment and repository: 15%

- Deployed on Render, with the live link in the README
- README covers what it does, how to run it locally, how to run the tests, and the endpoints
- Meaningful commit history

## Explain-it check: 10%

- The learner explains one route, one test, or why the server validates input, clearly and correctly
