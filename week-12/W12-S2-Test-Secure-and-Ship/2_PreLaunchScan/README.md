# Exercise 2: Pre-launch scan

20 minutes · individual or pairs

## User story

As a team, we want our project checked for common security mistakes before launch, so the first person to find them isn't an attacker.

## Brief

Run the scanner on the fixtures, then on your project, and fix every high finding. Run npm audit in the server and client.

Add one rule of your own for a mistake your team made, with a planted example and a test, then work through the red-team prompts.

## Acceptance criteria

- No high findings in your project
- npm audit clean, or each finding explained
- A new rule with a fixture and a passing test
- Red-team prompts tried, with results recorded
- SECURITY-REVIEW.md updated

## Suggested steps

1. Scan the fixtures
2. Scan your project and fix
3. npm audit
4. Add a rule
5. Red-team and record

## Run it

```bash
npm install
npm test
npm run scan -- fixtures/bad      # see what it finds
npm run scan -- ../../path/to/your/project
```

Fix every high finding in your project. Then add one rule of your own for a mistake your team made, with a planted example in `fixtures/bad` and a test.
