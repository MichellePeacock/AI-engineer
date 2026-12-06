const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { Pool } = require("pg");
const { migrate } = require("../src/migrate");

let pool;
beforeAll(async () => {
  pool = new Pool({ connectionString: process.env.DATABASE_URL_TEST });
  await pool.query("drop table if exists notes, users, schema_migrations cascade");
});
afterAll(() => pool.end());

test("runs every migration once, in order", async () => {
  expect(await migrate(pool)).toEqual(["001_users.sql", "002_notes.sql"]);
  expect(await migrate(pool)).toEqual([]);
});

test("the schema enforces the rules", async () => {
  const { rows: [user] } = await pool.query("insert into users (email, password_hash) values ('a@example.com', 'x') returning id");
  await expect(pool.query("insert into users (email, password_hash) values ('a@example.com', 'y')")).rejects.toThrow(/unique/);
  await expect(pool.query("insert into notes (user_id, title) values ($1, '')", [user.id])).rejects.toThrow(/check/);
  await expect(pool.query("insert into notes (user_id, title) values (9999, 'Hi')")).rejects.toThrow(/foreign key/);
});

test("a failing migration is rolled back and reported", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mig-"));
  fs.writeFileSync(path.join(dir, "003_broken.sql"), "create table half_done (id int); select * from no_such_table;");
  await expect(migrate(pool, dir)).rejects.toThrow("Migration 003_broken.sql failed");
  const { rows } = await pool.query("select to_regclass('half_done') as t");
  expect(rows[0].t).toBeNull();
});
