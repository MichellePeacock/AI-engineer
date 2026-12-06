# Exercise 2: Prompt builder

20 minutes · individual or pairs

## User story

As a developer, I want to build prompts from a structured brief, so every prompt in my app is complete and consistent.

## Brief

Write buildPrompt, which turns an R-T-C-F-C brief with optional examples into the system prompt and messages the API expects.

Then rewrite the three weak prompts in PROMPTS.md, run weak and strong versions, and record the difference.

## Acceptance criteria

- Role and task are required, with clear errors
- The system prompt has role, context, format and rules in order, leaving out missing parts
- Examples become alternating user and assistant turns before the task
- Three prompts rewritten and compared in PROMPTS.md
- npm test passes

## Suggested steps

1. Write the validation
2. Build the system prompt
3. Add the examples and the task
4. Run the tests
5. Do the rewrite workshop

## Run it

```bash
npm install
npm test
npm run run     # optional: sends the example prompt to Claude (needs .env)
```

Then do the rewrite workshop in `PROMPTS.md`, in Claude.ai or with `run.js`.
