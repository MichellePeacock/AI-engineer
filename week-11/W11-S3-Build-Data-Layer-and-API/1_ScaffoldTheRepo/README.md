# Exercise 1: Scaffold the repo

20 minutes · individual or pairs

## User story

As a team, we want a working, deployed skeleton from the first day, so every feature lands on something that already works.

## Brief

Copy the project template into your repo, rename the templates folders, and fill in CLAUDE.md from your architecture.

Open a pull request to prove CI runs, turn on branch protection, and deploy both services with render.yaml.

## Acceptance criteria

- server/ and client/ tests pass locally and in CI
- .github and .claude folders in place
- CLAUDE.md filled in from your architecture
- Branch protection requires CI and one approval
- Both services live, and the client shows API: up

## Suggested steps

1. Copy and rename
2. Fill in CLAUDE.md
3. Open a pull request
4. Protect main
5. Deploy with the Blueprint

## Use the template

Copy everything in `project-template/` into the root of your group repo, then rename `templates/github` to `.github` and `templates/claude` to `.claude` (with the dots).

```bash
cd server && npm install && npm test
cd ../client && npm install && npm test
```

Push, open a pull request, and check that both CI jobs pass. Then turn on branch protection for main.
