# Exercise 1: CLAUDE.md for a repo

20 minutes · individual or pairs

## User story

As a developer joining a project, I want Claude Code to know the project's rules from the first prompt, so it doesn't guess.

## Brief

Read the bookings API yourself and write its CLAUDE.md: commands, architecture, conventions, testing and at least three security rules.

Then ask Claude Code to explain the repo, check every claim, and compare your file with what /init writes.

## Acceptance criteria

- CLAUDE.md has all five sections, with no template text left
- It says how to run the tests
- At least three security rules that match the code
- Under 80 lines
- npm test passes

## Suggested steps

1. Read the code
2. Write CLAUDE.md
3. Ask Claude Code to explain the repo
4. Compare with /init in a copy
5. Commit

## Set up Claude Code

```bash
npm install -g @anthropic-ai/claude-code    # or follow the install guide on docs.claude.com
cd 1_ClaudeMdForARepo
npm install
npm test          # the bookings tests pass; the CLAUDE.md tests fail until you write it
claude            # start a session in this folder
```

## Then

1. Write `CLAUDE.md` yourself from `CLAUDE-TEMPLATE.md`, by reading the code. Don't use `/init` yet.
2. In a new session, ask Claude Code: "Explain this repo: what it does, how to run it, and where the risks are." Check every claim against the code.
3. Run `/init` in a copy of the folder, and compare its CLAUDE.md with yours. Keep the best of both.
