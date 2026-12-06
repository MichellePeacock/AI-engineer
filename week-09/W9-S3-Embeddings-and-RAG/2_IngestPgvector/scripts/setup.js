const { createPool, setupSchema } = require("../src/db");
const { DIM } = require("../src/embed");

(async () => {
  const pool = createPool(process.env.DATABASE_URL);
  await setupSchema(pool, DIM);
  console.log(`chunks table ready, with vector(${DIM})`);
  await pool.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
