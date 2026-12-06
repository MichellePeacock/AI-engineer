# Test plan

## What we test, and how

| Layer | Tool | What it proves | Where |
| --- | --- | --- | --- |
| API routes | Jest and supertest | Status codes, validation, auth and ownership | server/tests |
| Contract | contract runner | Every endpoint matches the agreed contract | server/tests/contract.test.js |
| Front end | Vitest and Testing Library | Pages render, forms validate, states show | client/src |
| AI feature | Jest with fake clients | Prompts, parsing, tools, approval, fallbacks | server/tests |
| AI quality | eval harness | Answers are right, cited and refuse when they should | evals/ |
| End to end (stretch) | Playwright | A user can complete the main journey on the live site | e2e/ |

## Coverage

Run `npx jest --coverage` in server/ and `npx vitest run --coverage` in client/.

| Area | Coverage | Gaps that matter | Issue |
| --- | --- | --- | --- |
| | | | |

Coverage shows what never ran, not what's correct. Look for untested branches in auth, ownership, validation and error handling first.

## The ten tests that matter most

The tests that would catch the most damaging bugs. Each must exist and pass.

1. A user can't read another user's data
2. A user can't change or delete another user's data
3. Invalid input gets a 400, before any database or model call
4. The AI feature's fallback works when the model fails
5. A prompt injection attempt doesn't trigger a write action
6.
7.
8.
9.
10.

## Manual checks before demo day

- [ ] The main journey on a phone-sized screen
- [ ] The main journey with only the keyboard
- [ ] Refresh on a deep link in the deployed client
- [ ] First request after the API has been asleep (Render free tier)
