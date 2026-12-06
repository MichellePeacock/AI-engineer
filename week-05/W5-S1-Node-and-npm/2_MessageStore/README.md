# Exercise 2: A message store

20 minutes · individual or pairs

## User story

As a user of a command-line tool, I want my messages saved to a file, so they're still there next time I run it.

## Brief

Complete store.js, a module with addMessage and listMessages that read and write messages.json using fs/promises.

Then finish cli.js so node cli.js add "Hello" saves a message and node cli.js list prints them all.

## Acceptance criteria

- store.js exports addMessage and listMessages using module.exports
- Both functions use fs/promises with async and await
- add saves the message with a timestamp; list prints them numbered
- A missing messages.json is treated as an empty list
- An unknown command prints usage help and exits with code 1

## Suggested steps

1. Open 2_MessageStore and read the TODOs
2. Write listMessages, handling ENOENT
3. Write addMessage to read, push and write back
4. Wire up the commands in cli.js
5. Delete messages.json, test again, then commit

## Usage

```bash
node cli.js add "Remember the milk"
node cli.js list
node cli.js banana     # prints usage help, exit code 1
```

## Bonus

Look up `fs.appendFile`. When would it be a better choice than reading the whole file and writing it back?
