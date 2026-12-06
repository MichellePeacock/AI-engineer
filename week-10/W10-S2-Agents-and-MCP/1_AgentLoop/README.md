# Exercise 1: Build the agent loop

20 minutes · individual or pairs

## User story

As a busy professional, I want an inbox agent that handles routine replies but never sends anything without my say-so.

## Brief

Write runAgent: tools from a definitions object, approval before any side-effect tool, a trace of every step, and a status that says why it stopped.

Then run it on the sample inbox and try declining a send.

## Acceptance criteria

- Read-only tools run without asking; send_email always asks
- Declined actions aren't run, are traced, and go back as errors
- Unknown tools become error results
- It stops with max_turns or budget statuses
- npm test passes

## Suggested steps

1. The done path
2. Running tools
3. Approval for side effects
4. Turn and budget limits
5. Try cli.js

## Run it

```bash
npm install
npm test
npm run agent      # needs .env; you'll be asked to approve every email
```

Try declining a send, and see how the agent reacts. Then look at the trace it prints.
