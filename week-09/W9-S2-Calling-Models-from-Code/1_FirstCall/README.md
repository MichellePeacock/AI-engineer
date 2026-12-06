# Exercise 1: First call, two ways

20 minutes · individual or pairs

## User story

As a developer, I want to call Claude from my code, so I understand exactly what my app sends and receives.

## Brief

Write askRaw, which calls the Messages API with fetch and returns the text, usage and stop reason, with clear errors.

Then write ask, which does the same through the SDK. The tests use fake responses; run cli.js with your key to try it for real.

## Acceptance criteria

- askRaw sends the right URL, method, headers and body
- Text blocks are joined; usage and stop reason are returned
- API errors include the status and the API's message
- No key: a clear error before any request
- ask returns the same shape through the SDK; npm test passes

## Suggested steps

1. Build the request
2. Parse the response
3. Handle errors
4. Write ask with the SDK
5. Run cli.js with your key

## Run it

```bash
npm install
npm test
cp .env.example .env      # add your API key
npm run ask -- "What is a status code?"
```

The SDK test uses the real SDK with a fake `fetch`, so you can see that the SDK sends the same request you built by hand.
