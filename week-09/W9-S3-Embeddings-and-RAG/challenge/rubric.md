# Week 9 rubric: RAG assistant over a real dataset

Marked out of 100, with written feedback. Not a rubric checkpoint; checkpoint 4 in Week 10 builds on these skills.

## Ingestion and retrieval: 25%

- At least 20 documents ingested by a repeatable script, with sensible chunking
- pgvector table with the right dimension and an index; parameterised queries
- Re-running ingestion doesn't duplicate data

## Grounded answers: 25%

- Answers cite sources, and the API returns which documents were used
- A threshold refuses questions the data doesn't cover, without calling the model
- Sources are delimited and treated as data in the prompt

## Evaluation: 20%

- At least 10 questions with expected documents or text, including 3 refusals and an injection attempt
- Score recorded, with at least one change and its before-and-after result

## Security and cost: 15%

- Key only on the server; rate limiting and input size limits on the route
- Dataset is allowed to be used and contains no personal data
- Token usage logged per request

## Explain-it check: 15%

- The learner explains how a question becomes an answer, including the similarity search and the prompt, and justifies one design choice
- The AI usage note is honest and specific
