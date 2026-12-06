# Exercise 3: Answer with sources

20 minutes · individual or pairs

## User story

As a customer, I want answers that show where they came from, and an honest "I don't know" when the help centre doesn't cover my question.

## Brief

Write buildRagPrompt, citedSources and answer: numbered sources, citations parsed from the reply, and an I-don't-know path that never calls the model.

Then connect it to your Exercise 2 database and run the evaluation questions.

## Acceptance criteria

- Sources numbered and tagged; tags inside chunks stripped
- Citations unique, sorted and limited to real sources
- Low scores return I don't know, with no model call
- Answers return the documents they cite
- npm test passes; evaluation questions run

## Suggested steps

1. Write buildRagPrompt
2. Write citedSources
3. Write answer
4. Run the tests
5. Run the evaluation questions for real

## Run it

```bash
npm install
npm test
```

To ask real questions, finish Exercise 2 first, copy its `.env` here, add your Anthropic key, and run:

```bash
npm run ask -- "Can I return a personalised mug?"
```

Then run every question in `evals/questions.json` and note which pass. Your weekly challenge starts from here.
