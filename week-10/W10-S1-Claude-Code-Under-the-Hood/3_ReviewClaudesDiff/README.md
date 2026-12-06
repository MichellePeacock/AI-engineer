# Exercise 3: Review Claude's diff

20 minutes · individual or pairs

## User story

As a reviewer, I want to catch the problems in an AI-generated pull request before they reach main.

## Brief

Review pull request #31 in REVIEW-ME.md: find every problem, label it, and decide whether to approve.

Then write Claude Code permissions that allow the tests and deny secrets, network tools and destructive commands.

## Acceptance criteria

- At least six problems found, each with a line and a fix
- Every blocking issue explains the risk
- A decision with a reason
- settings.json allows npm test and denies .env, curl, wget, rm -rf and git push
- npm test passes

## Suggested steps

1. Read the description, then the diff
2. Run the security checklist
3. Write REVIEW.md
4. Write settings.json
5. Compare with another pair

## Two parts

1. Review `REVIEW-ME.md` and fill in `REVIEW.md`. Use the security checklist from Week 7.
2. Write Claude Code permissions in `templates/claude/settings.json`, then `npm test`.

In a real project the file lives at `.claude/settings.json` (with the dot). It's stored without one here so it isn't hidden. Rules look like `Bash(npm test)`, `Bash(git push:*)` and `Read(./.env)`; check the current permissions docs for the exact syntax.
