// Ask a question over the handbook you ingested in Exercise 2. Copy that folder's .env here first.
const Anthropic = require("@anthropic-ai/sdk");
const { answer } = require("./src/rag");
const { createPool } = require("../2_IngestPgvector/src/db");
const { embedQuery } = require("../2_IngestPgvector/src/embed");
const { search } = require("../2_IngestPgvector/src/store");

(async () => {
  const pool = createPool(process.env.DATABASE_URL);
  const question = process.argv.slice(2).join(" ") || "How long will my refund take?";
  const r = await answer(question, {
    search: (q, k) => search(pool, embedQuery, q, k),
    client: new Anthropic(),
    model: process.env.ANTHROPIC_MODEL,
  });
  console.log(r.answer);
  console.log("Sources:", r.sources.map((s) => `[${s.n}] ${s.doc_id}`).join(", ") || "none");
  await pool.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
