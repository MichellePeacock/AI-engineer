const pgvector = require("pgvector/pg");
const { chunkText } = require("./chunk");

// TODO 2: ingest(pool, embed, docs) stores every document as embedded chunks, and returns how many chunks it stored.
//   docs look like [{ id: "refunds.md", text: "..." }]
//   For each doc:
//     - delete any chunks already stored for that doc_id, so re-running doesn't duplicate them
//     - chunk the text, then embed all its chunks in ONE call: await embed(chunks)
//     - insert each chunk with a parameterised query:
//         insert into chunks (doc_id, chunk_index, content, embedding) values ($1, $2, $3, $4)
//       passing pgvector.toSql(vector) for the embedding
async function ingest(pool, embed, docs, chunkOptions) {
  return 0;
}

// TODO 3: search(pool, embedQuery, query, k = 3) returns the k closest chunks, best first:
//     [{ doc_id, chunk_index, content, score }]
//   <=> is cosine distance (0 = identical), so score = 1 - distance.
//   select doc_id, chunk_index, content, 1 - (embedding <=> $1) as score
//   from chunks order by embedding <=> $1 limit $2
//   score comes back from Postgres as a number; make sure it is one.
async function search(pool, embedQuery, query, k = 3) {
  return [];
}

module.exports = { ingest, search };
