# Exercise 1: Token budget

20 minutes · individual or pairs

## User story

As a developer, I want to estimate the size and cost of a request before I send it, so I never blow the context window or the budget.

## Brief

Write the functions that estimate tokens, check a conversation fits the context window, trim the oldest messages when it doesn't, and work out the cost of a reply.

Optional: with an API key, compare your estimate with the real count from the token counting endpoint.

## Acceptance criteria

- estimateTokens uses the 4-characters rule and rounds up
- estimateConversation adds the system prompt and 3 tokens per message
- fitsContext leaves room for the reply
- trimToFit keeps the system prompt and latest message, without mutating, and throws when it can't fit
- npm test passes

## Suggested steps

1. Read the tests
2. estimateTokens and estimateConversation
3. fitsContext
4. trimToFit
5. Optional: npm run count

## Run it

```bash
npm install
npm test
```

Optional, with an API key in `.env` (copy `.env.example`):

```bash
npm run count -- "Any sentence you like"
```

It compares your estimate with the real count from the API's token counting endpoint, which is free to call.
