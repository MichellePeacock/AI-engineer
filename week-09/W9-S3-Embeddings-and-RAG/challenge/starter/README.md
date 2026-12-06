# RAG assistant: starter notes

Start from your Exercise 2 and 3 code: chunking, pgvector search and answer() with citations.

## Suggested layout

```
data/            your source documents (or a script that fetches them)
db/schema.sql
src/             chunk, embed, store, rag
evals/questions.json
evals/run.js     runs every question and prints a score
server.js        optional: POST /api/ask, with the key server-side (week 9 session 2 challenge)
README.md
```

## Choosing a dataset

Pick something you can legally use and are happy to send to an AI provider: public docs, your own notes, a product manual, council or NHS public guidance. No personal data, nothing confidential.

## Evaluation

Write at least 10 questions in `evals/questions.json`: at least 7 the data answers (with the document that should be cited) and at least 3 it doesn't, including one prompt injection attempt. Record your score before and after every change you make to chunking, k or the prompt.
