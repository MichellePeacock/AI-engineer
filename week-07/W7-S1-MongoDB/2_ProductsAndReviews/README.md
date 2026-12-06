# Exercise 2: Products and reviews

20 minutes · individual or pairs

## User story

As the developer of a shop, I want product data checked before it's saved, so the catalogue never contains broken records.

## Brief

Complete the Product model: required fields, a price that can't be negative, a category from a fixed list, and embedded reviews with a rating from 1 to 5.

Make the validation tests pass, then the database tests.

## Acceptance criteria

- name required and trimmed; price required with min 0
- category limited to the enum, with a default
- reviews embedded with rating required, from 1 to 5, as a whole number
- An averageRating virtual calculated from the reviews
- npm test passes

## Suggested steps

1. Copy .env.example to .env and set MONGODB_URI_TEST
2. Run npm test and read the failures
3. Complete the schema rules
4. Add the review subdocument schema and the virtual
5. Run the tests until they pass, then commit

## Setup

```bash
cp .env.example .env     # set MONGODB_URI_TEST to a test database
npm install
npm test
```

The validation tests don't need a database. The database tests use `MONGODB_URI_TEST` and empty the collection before each test, so never point it at real data.
