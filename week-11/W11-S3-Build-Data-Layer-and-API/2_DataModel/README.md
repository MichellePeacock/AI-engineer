# Exercise 2: Data model and migrations

20 minutes · individual or pairs

## User story

As a team, we want our database built from version-controlled migrations, so every environment has the same schema.

## Brief

Fill in DATA-MODEL.md, then replace the example migrations with your own: constraints, foreign keys, ownership columns and indexes.

Run the migration tests, then migrate your deployed database and add seed data.

## Acceptance criteria

- DATA-MODEL.md with entities, a diagram and the rules
- Migrations with constraints, foreign keys and indexes
- Every user-owned table has an indexed user_id
- Running migrate twice changes nothing; tests pass
- Seed data loaded, all of it fake

## Suggested steps

1. Fill in DATA-MODEL.md
2. Write the migrations
3. Run the tests
4. Migrate the deployed database
5. Seed

## Run it

```bash
createdb project_test
cp .env.example .env
npm install
npm test
npm run migrate
```

Replace the example migrations with your own data model. Never edit a migration that has already run on a shared database: add a new one.
