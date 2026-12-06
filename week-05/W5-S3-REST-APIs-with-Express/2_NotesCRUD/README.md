# Exercise 2: Notes CRUD

20 minutes · individual or pairs

## User story

As a developer building a notes app, I want a REST API that creates, reads, updates and deletes notes, so any front end can use it.

## Brief

The starter API can list, read and create notes, stored in a JSON file. Add PUT and DELETE, validate with your validateNote from Session 2, and return the right status code for every outcome.

Then run the Supertest tests provided, and add tests for your new routes.

## Acceptance criteria

- PUT /api/notes/:id updates a note and returns 200, or 400 or 404
- DELETE /api/notes/:id returns 204, or 404
- POST and PUT reject invalid notes with 400 and the error list
- Only title and body are saved: extra fields are ignored
- All the given tests pass, plus at least two you wrote for PUT and DELETE

## Suggested steps

1. Run npm install and npm test, and read which tests fail
2. Add the PUT route with validation
3. Add the DELETE route
4. Write tests for both
5. Try the routes with curl, then commit

## Endpoints

| Method | Path | Success | Errors |
| --- | --- | --- | --- |
| GET | /api/notes | 200 | |
| GET | /api/notes/:id | 200 | 404 |
| POST | /api/notes | 201 | 400 |
| PUT | /api/notes/:id | 200 | 400, 404 |
| DELETE | /api/notes/:id | 204 | 404 |

## Run

```bash
npm install
npm test
npm start
```

Tests use a temporary data file, so they never touch `data/notes.json`.
