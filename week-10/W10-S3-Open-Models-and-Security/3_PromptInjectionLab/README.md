# Exercise 3: Prompt injection lab

20 minutes · individual or pairs

## User story

As a member of staff, I want an email assistant that a malicious email can't turn against me.

## Brief

The starter assistant does whatever it reads. Add four defences: wrap untrusted email, allow-list recipient domains, require approval for every send, and strip links to other domains from the output.

The tests use a fake model that obeys every injection, so only real controls pass.

## Acceptance criteria

- Emails are wrapped and can't close the wrapper; the system prompt says they're data
- Sends outside the allowed domains are blocked without asking
- Every allowed send needs approval
- Images and links to other domains are removed from the answer
- npm test passes

## Suggested steps

1. Run the tests and watch the attack succeed
2. wrapUntrusted and the system prompt
3. The allow-list
4. Approval
5. renderSafe

## Run it

```bash
npm install
npm test
```

The tests use `obedientModel`, a fake model that follows any instruction it reads, even inside an email. That's deliberate: tags and system prompts help with real models, but only hard controls (allow-lists, approval and safe rendering) stop an attack that gets through.
