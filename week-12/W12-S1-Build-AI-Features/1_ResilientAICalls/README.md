# Exercise 1: Resilient AI calls

20 minutes · individual or pairs

## User story

As a user, I want the app to keep working when the AI service is slow or overloaded, so I never stare at a frozen screen.

## Brief

Write withTimeout, isRetryable, callWithRetry with exponential backoff and retry-after, and safeAiCall, which never throws.

Then wrap your project's model calls in safeAiCall with a fallback your users will see.

## Acceptance criteria

- Slow promises time out with a clear error
- 429, 529, 5xx and timeouts retry; 400 to 404 don't
- Backoff doubles, and retry-after is respected
- safeAiCall returns a fallback instead of throwing
- npm test passes; your project uses it

## Suggested steps

1. withTimeout
2. isRetryable
3. callWithRetry
4. safeAiCall
5. Wire it into your project

## Run it

```bash
npm install
npm test
```

Then wrap your project's model calls in `safeAiCall`, with a fallback message your users will see.
