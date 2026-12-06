# Exercise 3: Contract tests

20 minutes · individual or pairs

## User story

As a team, we want every endpoint tested against the contract, so the front end and back end fit without surprises.

## Brief

Copy the contract runner into your server and point it at your app. Add an entry for every example in your API contract, including errors and auth failures.

Then build endpoints until they pass, one pull request per endpoint.

## Acceptance criteria

- The runner in your server, unchanged
- An entry for every contract example, including 400, 401, 403 and 404
- Entries for logged-in routes include headers
- At least two endpoints passing their entries
- Each endpoint merged through its own reviewed pull request

## Suggested steps

1. Copy the runner
2. Write the contract entries
3. Watch them fail
4. Build endpoints
5. Merge one at a time

## Run it

```bash
npm install
npm test
```

Copy `contract.js` and `tests/contract.test.js` into your server, point the test at your `createApp`, and add an entry for every example in your API contract. Add the `headers` field for routes that need a logged-in user.
