# Exercise 2: Test first with Claude

20 minutes · individual or pairs

## User story

As a user, I want to cancel a booking I no longer need, so the room is free for someone else.

## Brief

Turn the six todo tests into real tests from FEATURE.md, run them, and commit them failing.

Then use Claude Code in plan mode to make them pass without touching your tests, and review the diff before you commit.

## Acceptance criteria

- Six real tests covering 401, 404, 403, 200, 409 and the freed slot
- The failing tests committed before any implementation
- Claude Code's change makes them pass with the tests unchanged
- The diff reviewed, with nothing unrelated changed
- All tests pass

## Suggested steps

1. Write the tests
2. Run them and commit
3. Plan mode prompt
4. Review and accept
5. Run the tests and commit

## Run it

```bash
npm install
npm test           # 6 todo tests: turn them into real ones
git init && git add . && git commit -m "Bookings API"
claude
```

Write and commit the failing tests before you ask for any code. A good prompt:

> Read FEATURE.md and tests/cancel.test.js. Make the tests pass with the smallest change to src/. Don't change the tests. Show me the plan first.

Use plan mode (Shift+Tab) so you approve the plan before any file changes.
