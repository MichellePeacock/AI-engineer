const { Pool } = require("pg");
const { migrate } = require("./src/migrate");

(async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const ran = await migrate(pool);
  console.log(ran.length ? `Ran: ${ran.join(", ")}` : "Already up to date");
  await pool.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
