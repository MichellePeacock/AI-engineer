# Exercise 3: Mock the GitHub API

20 minutes · individual or pairs

## User story

As a developer, I want to test my API client without calling the real API, so my tests are fast, free and reliable.

## Brief

github.js has a getUserRepos function that uses fetch. Write tests that mock fetch to cover success, a missing username, a 404, a rate limit (403) and a network failure.

No test may make a real network request.

## Acceptance criteria

- global.fetch replaced with a jest.fn in every test
- Five tests: success, missing username, 404, 403 and network failure
- Each test checks the URL that was requested, or that no request was made
- The tests pass with your Wi-Fi turned off
- A comment names two other things you'd mock in a real project

## Suggested steps

1. Read github.js and the example test
2. Reset the mock in beforeEach
3. Write the success test, then the error tests
4. Turn off Wi-Fi and run the tests
5. Commit

## Setup

```bash
npm install
npm test
```

The first test is written for you as an example. No test may call the real GitHub API.
