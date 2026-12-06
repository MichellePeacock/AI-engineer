# Exercise 1: Make the tests pass

20 minutes · individual or pairs

## User story

As a developer, I want to use failing tests to find bugs, so I can fix code with confidence that I haven't broken anything else.

## Brief

accounting.js has a VAT calculator with three bugs. The tests are correct: treat them as the specification.

Run the tests, read each failure, and fix accounting.js until everything passes. Don't change the tests.

## Acceptance criteria

- npm test passes with every test green
- No changes to tests/accounting.test.js
- A comment above each fix explains the bug
- You ran the tests in watch mode while fixing

## Suggested steps

1. Run npm install, then npm test
2. Read the first failure: expected versus received
3. Fix one bug at a time, re-running the tests
4. Add a comment for each fix
5. Commit when everything is green

## Setup

```bash
npm install
npm test
npm run test:watch
```

The tests are the specification. Change `accounting.js` only.
