# Exercise 1: Set up the team repo

20 minutes · individual or pairs

## User story

As a development team, we want a repo that protects our main branch, so nobody's change can break everyone else's work.

## Brief

One person creates the group repo and adds the others as collaborators. Add the templates and the CI workflow from this folder, protect main, and open your first pull request to prove the checks run.

Every team member must open and merge one small pull request today.

## Acceptance criteria

- Repo created with all members as collaborators
- main protected: pull requests only, one approval, CI must pass
- Issue templates, a pull request template and CONTRIBUTING.md committed
- The CI workflow runs on a pull request and shows a green tick
- Each member has merged one reviewed pull request

## Suggested steps

1. Create the repo and invite the team
2. Copy in the templates and the workflow
3. Set up branch protection on main
4. Each member opens a small pull request
5. Review and merge each other's pull requests

## Files

Copy everything in `templates/` into the root of your group repo, then **rename the `github` folder to `.github`** (with the dot; it's stored without one here so it isn't hidden). The result should be:

```
.github/workflows/ci.yml
.github/pull_request_template.md
.github/ISSUE_TEMPLATE/bug.md
.github/ISSUE_TEMPLATE/feature.md
CONTRIBUTING.md
```

## Protect main

Settings, then Branches (or Rules, then Rulesets). Add a rule for `main`:

- Require a pull request before merging, with 1 approval
- Require status checks to pass: choose the `test` job
- Do not allow bypassing the above settings

The `test` check only appears in the list after the workflow has run once, so open a pull request first.
