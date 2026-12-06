const fs = require("node:fs");
const path = require("node:path");
const { createPool } = require("../src/db");
const { embed } = require("../src/embed");
const { ingest } = require("../src/store");

(async () => {
  const dir = path.join(__dirname, "..", "data");
  const docs = fs.readdirSync(dir).filter((f) => f.endsWith(".md"))
    .map((f) => ({ id: f, text: fs.readFileSync(path.join(dir, f), "utf8") }));
  const pool = createPool(process.env.DATABASE_URL);
  console.log(`Stored ${await ingest(pool, embed, docs, { maxWords: 60, overlap: 10 })} chunks from ${docs.length} documents`);
  await pool.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
