# Exercise 2: Mock the contract

20 minutes · individual or pairs

## User story

As a front-end developer, I want a mock API that behaves exactly like the contract, so I can build and test the UI before the server exists.

## Brief

Implement the four functions in mock.js so they follow API-CONTRACT.md exactly, including the errors.

The contract tests check the mock, and the TaskBoard tests check the UI running on it. Then run the whole app on the mock with npm run dev:mock.

## Acceptance criteria

- createTask trims, rejects blank and over-long titles with the contract's 400 errors
- updateTask changes only done; missing tasks are a 404
- deleteTask returns null, or a 404
- All contract and TaskBoard tests pass
- The app runs with npm run dev:mock and no back end

## Suggested steps

1. Read the contract and contract.js
2. listTasks and createTask
3. updateTask and deleteTask
4. Run all the tests
5. Run the app on the mock

## Run it

```bash
npm install
npm test
npm run dev:mock    # the whole app, running on the mock: no back end needed
```

`npm run dev:mock` starts Vite in mock mode, and `src/api/index.js` picks the mock. Plain `npm run dev` uses the real HTTP client, ready for when the back end exists.

## Contract tests

`src/api/contract.js` holds one set of tests for any implementation of the API. Today it checks the mock. Run the same tests against `httpApi` and your real server, and you know the mock didn't lie.
