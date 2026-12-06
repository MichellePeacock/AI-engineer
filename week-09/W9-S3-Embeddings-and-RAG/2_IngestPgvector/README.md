# Exercise 2: Ingest into pgvector

20 minutes · individual or pairs

## User story

As a developer, I want my documents stored as searchable embeddings, so an assistant can find the right passage for any question.

## Brief

Write chunkText, then ingest, which chunks, embeds and stores each document without duplicates, and search, which returns the closest chunks with a score.

The tests use a real Postgres database with pgvector and the local embedder.

## Acceptance criteria

- chunkText overlaps chunks, with no empty tail
- ingest embeds once per document, with parameterised inserts
- Re-ingesting doesn't duplicate chunks
- search returns k chunks, best first, with scores
- Handbook questions find the right document; npm test passes

## Suggested steps

1. Install pgvector and create the databases
2. Write and test chunkText
3. Write ingest
4. Write search
5. Run setup, ingest and search

## Set up the database

Local Postgres (from week 6), with the pgvector extension installed:

```bash
# macOS with Homebrew
brew install pgvector

# Ubuntu or WSL
sudo apt install postgresql-16-pgvector

createdb rag
createdb rag_test
```

Or Supabase: Database, then Extensions, and turn on `vector`. Use the connection string from Project settings, then Database.

## Run it

```bash
cp .env.example .env
npm install
npm test               # uses DATABASE_URL_TEST
npm run db:setup       # creates the chunks table in DATABASE_URL
npm run ingest
npm run search -- "how long do refunds take"
```

Add a `VOYAGE_API_KEY` for real embeddings (voyageai.com has a free allowance), then run `db:setup` and `ingest` again: the vector size changes from 256 to 1024.
