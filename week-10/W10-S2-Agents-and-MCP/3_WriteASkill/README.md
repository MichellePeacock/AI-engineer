# Exercise 3: Write a skill

20 minutes · individual or pairs

## User story

As a developer, I want release notes written the same way every time, without explaining the process again.

## Brief

Write the release-notes script that groups conventional commits, and a SKILL.md whose description says what it does and when to use it.

Then install the skill in Claude or Claude Code and ask for release notes.

## Acceptance criteria

- The name matches the folder
- The description says what and when, under 1,024 characters
- SKILL.md points to the script, with no TODOs
- The script groups commits exactly as specified
- npm test passes

## Suggested steps

1. Write the script
2. Test it on the sample log
3. Write SKILL.md
4. Run the tests
5. Install and try it

## Run it

```bash
npm install
npm test
node release-notes/scripts/release-notes.js < release-notes/examples/sample-log.txt
```

## Use it

Zip the `release-notes` folder and upload it in Claude (Settings, then Capabilities, then Skills), or copy it into `.claude/skills/` in a project for Claude Code. Then ask: "Write release notes for the last ten commits."
