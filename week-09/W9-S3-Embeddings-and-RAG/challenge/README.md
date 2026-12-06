# Weekly challenge: RAG assistant over a real dataset

Start now  ·  individual  ·  due before Week 10, Session 1

Build a RAG assistant over a dataset you choose: ingest it into pgvector, answer with citations, refuse when the data doesn't cover the question, and prove its quality with an evaluation set. Serve it from an API with the key on the server. This is the first week of AI as teammate: you may use AI coding tools, but you must explain and test every line.

## What you need to deliver

- An ingestion script for at least 20 documents or pages you're allowed to use
- POST /api/ask returning { answer, sources }, with the key server-side and rate limiting
- An evaluation set of at least 10 questions, including 3 it should refuse, with your score
- A README with the dataset, chunking choices, threshold, evaluation results and an AI usage note

## Stretch goal

Add a React chat page from week 8 that shows sources as links, or try hybrid search that combines keyword and vector scores.

## This challenge brings together

1. How models work and what you send them
2. API calls, structured output and tools
3. Embeddings, pgvector and grounded answers

## Submission

Share the link to your GitHub repository with your trainer.
