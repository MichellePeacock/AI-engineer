# Exercise 2: Evaluation harness

20 minutes · individual or pairs

## User story

As a team, we want to know whether each change to our AI feature makes it better or worse, before it reaches users.

## Brief

Write the checks, runEvals with a per-tag summary, and compareReports, which shows what a change fixed and broke.

Then write at least 10 cases for your own AI feature and record your first score.

## Acceptance criteria

- Every check type works; unknown types throw
- runEvals scores cases in order and groups by tag
- A case that throws counts as failed
- compareReports lists fixed and broken cases and the change in score
- npm test passes; 10 project cases scored

## Suggested steps

1. The checks
2. runEvals
3. compareReports
4. Run the sample evals
5. Write your project's cases

## Run it

```bash
npm install
npm test
npm run evals
```

Then copy `src/evals.js` into your project, write at least 10 cases for your AI feature in `evals/cases.json`, and point `run-evals.js` at the real feature. Record the score before and after every prompt change.
