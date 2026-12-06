# Exercise 2: Structured extraction

20 minutes · individual or pairs

## User story

As a support team, we want every incoming email turned into a ticket with a category and urgency, so the right person sees it first.

## Brief

Write triage, which asks for JSON matching the ticket schema, checks it with zod, and retries once with feedback if the JSON or the values are wrong.

The email is wrapped in tags, and the system prompt says to treat it as data.

## Acceptance criteria

- output_config has the schema; the email is in <email> tags
- Valid replies return the ticket and usage
- Bad JSON or values get one retry, with the error as feedback
- A second failure throws "Could not triage email"
- Usage is summed across calls; npm test passes

## Suggested steps

1. Make the first call
2. Parse and validate
3. Add the retry
4. Add up the usage
5. Try cli.js on a real-looking email

## Run it

```bash
npm install
npm test
npm run triage    # needs .env
```

`output_config.format` asks Claude to reply with JSON that matches the schema. Check it with zod anyway: the schema guards the shape, but your code is responsible for what it accepts.
