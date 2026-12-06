const fs = require("node:fs");
const path = require("node:path");

// Runs every .sql file in migrations/ that hasn't run yet, in name order, each in a transaction.
// Records what has run in a schema_migrations table, so running it again does nothing.
async function migrate(pool, dir = path.join(__dirname, "..", "migrations")) {
  await pool.query("create table if not exists schema_migrations (name text primary key, run_at timestamptz not null default now())");
  const done = new Set((await pool.query("select name from schema_migrations")).rows.map((r) => r.name));
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
  const ran = [];
  for (const file of files) {
    if (done.has(file)) continue;
    const client = await pool.connect();
    try {
      await client.query("begin");
      await client.query(fs.readFileSync(path.join(dir, file), "utf8"));
      await client.query("insert into schema_migrations (name) values ($1)", [file]);
      await client.query("commit");
      ran.push(file);
    } catch (err) {
      await client.query("rollback");
      throw new Error(`Migration ${file} failed: ${err.message}`);
    } finally {
      client.release();
    }
  }
  return ran;
}

module.exports = { migrate };
