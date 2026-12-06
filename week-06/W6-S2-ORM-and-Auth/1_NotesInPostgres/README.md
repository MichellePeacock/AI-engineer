# Exercise 1: Notes in Postgres

20 minutes · individual or pairs

## User story

As a notes app user, I want my notes stored in a real database, so they survive restarts and deploys.

## Brief

The starter is your week 5 notes API, with the JSON file replaced by a Sequelize Note model. List and create are done. Complete get-one, update and delete using the model.

Run the tests against a separate test database, then seed the dev database and try it with curl.

## Acceptance criteria

- GET /api/notes/:id uses findByPk and returns 404 when missing
- PUT updates title and body only, with validation, returning 200, 400 or 404
- DELETE uses destroy and returns 204 or 404
- npm test passes against the test database
- npm run seed fills the dev database, and the notes survive a server restart

## Suggested steps

1. Create notes_dev and notes_test databases, then copy .env.example to .env
2. Run npm install and npm test to see what fails
3. Complete the three routes
4. Run the tests until they pass
5. Seed, restart, check the notes are still there, then commit

## Setup

```bash
psql -U postgres -c "CREATE DATABASE notes_dev;"
psql -U postgres -c "CREATE DATABASE notes_test;"
cp .env.example .env
npm install
npm test            # uses DATABASE_URL_TEST
npm run seed        # fills notes_dev
npm start
```
