# Contributing

## Workflow

1. Pick an issue from the board and assign yourself.
2. Create a branch from up-to-date main: `git switch main && git pull && git switch -c feature/12-short-name`.
3. Commit small, clear changes. Write tests with the code.
4. Push and open a pull request. Fill in the template and link the issue (`Closes #12`).
5. Ask a teammate for review. Address comments with new commits.
6. Merge when approved and CI is green. Delete the branch.

## Review comments

Label each comment: **blocking**, **suggestion**, **question** or **nit**. Review the code, not the person.

## Never

- Push directly to main
- Commit `.env` files, keys or connection strings
- Merge your own pull request without a review
