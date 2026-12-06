# Exercise 3: Threat model

20 minutes · individual or pairs

## User story

As a team, we want to know how our system could be attacked, so the defences are built in from the start.

## Brief

Walk STRIDE and the OWASP LLM Top 10 across your architecture diagram. Record at least ten threats in THREAT-MODEL.md, each with a rating, a control and an issue.

Run the checker, then create the issues and assign the high-risk ones.

## Acceptance criteria

- At least ten threats, with four or more STRIDE categories
- At least three OWASP LLM risks
- Every threat rated, with a control and an issue number
- The example row removed; npm test passes
- High risks assigned on the board

## Suggested steps

1. Walk the diagram with STRIDE
2. Add the LLM risks
3. Rate and choose controls
4. Run the checker
5. Create and assign issues

## Check your threat model

```bash
npm install
npm test
```

The test checks the format and coverage. Whether the threats are realistic and the controls work is for your team and your trainer to judge.
