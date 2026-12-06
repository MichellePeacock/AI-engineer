# Exercise 1: Similarity by hand

20 minutes · individual or pairs

## User story

As a developer, I want to understand similarity search from first principles, so a vector database isn't a black box.

## Brief

Write dot, cosine and topK, then use the local embedder to rank sentences against a question.

Run explore.js with the car question and explain the result.

## Acceptance criteria

- dot checks lengths and multiplies correctly
- cosine returns 1, 0 and -1 for the right cases, and 0 for a zero vector
- topK returns the k best items, best first, with scores
- The refund question finds the refunds sentence
- npm test passes

## Suggested steps

1. Write dot
2. Write cosine
3. Write topK
4. Run explore.js
5. Explain the car result to a partner

## Run it

```bash
npm install
npm test
npm run explore -- "my car won't start"
```

Notice which sentence wins for the car question, and why the local embedder can't tell that "automobile" means "car".
