const { createPool } = require("../src/db");
const { embedQuery } = require("../src/embed");
const { search } = require("../src/store");

(async () => {
  const query = process.argv.slice(2).join(" ") || "how long do refunds take";
  const pool = createPool(process.env.DATABASE_URL);
  for (const r of await search(pool, embedQuery, query, 3)) {
    console.log(`${r.score.toFixed(3)}  ${r.doc_id}#${r.chunk_index}  ${r.content.slice(0, 70)}...`);
  }
  await pool.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
