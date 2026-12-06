const fs = require("node:fs");
const path = require("node:path");
const { Pool } = require("pg");

// We send vectors as text with pgvector.toSql(), and only read back content and scores,
// so node-postgres doesn't need to understand the vector type itself.
function createPool(connectionString) {
  return new Pool({ connectionString });
}

async function setupSchema(pool, dim) {
  const sql = fs.readFileSync(path.join(__dirname, "..", "db", "schema.sql"), "utf8").replaceAll("{{DIM}}", String(dim));
  await pool.query(sql);
}

module.exports = { createPool, setupSchema };
