const fs = require("node:fs");
const path = require("node:path");
const { createPool, setupSchema } = require("../src/db");
const { localEmbed, DIM } = require("../src/localEmbed");
const { ingest, search } = require("../src/store");

const dir = path.join(__dirname, "..", "data");
const docs = fs.readdirSync(dir).map((f) => ({ id: f, text: fs.readFileSync(path.join(dir, f), "utf8") }));
const embedQuery = (t) => localEmbed([t]).then(([v]) => v);
let pool;

beforeAll(async () => {
  pool = createPool(process.env.DATABASE_URL_TEST);
  await setupSchema(pool, DIM);
});
afterAll(() => pool.end());

test("stores every chunk, with its embedding", async () => {
  const embed = jest.fn(localEmbed);
  const count = await ingest(pool, embed, docs, { maxWords: 40, overlap: 5 });
  const { rows } = await pool.query("select count(*)::int as n from chunks");
  expect(count).toBeGreaterThan(docs.length);
  expect(rows[0].n).toBe(count);
  expect(embed).toHaveBeenCalledTimes(docs.length);
});

test("re-ingesting doesn't duplicate chunks", async () => {
  const first = await ingest(pool, localEmbed, docs, { maxWords: 40, overlap: 5 });
  await ingest(pool, localEmbed, docs, { maxWords: 40, overlap: 5 });
  const { rows } = await pool.query("select count(*)::int as n from chunks");
  expect(rows[0].n).toBe(first);
});

test.each([
  ["How long does a refund take?", "refunds.md"],
  ["How much is next-day delivery?", "shipping.md"],
  ["Can I phone your support team?", "contact.md"],
  ["Does the warranty cover accidental damage?", "warranty.md"],
])("%s finds %s first", async (question, doc) => {
  const [best] = await search(pool, embedQuery, question, 3);
  expect(best.doc_id).toBe(doc);
});

test("returns k results, best first, with numeric scores", async () => {
  const results = await search(pool, embedQuery, "returns label post office", 2);
  expect(results).toHaveLength(2);
  expect(typeof results[0].score).toBe("number");
  expect(results[0].score).toBeGreaterThanOrEqual(results[1].score);
  expect(Object.keys(results[0]).sort()).toEqual(["chunk_index", "content", "doc_id", "score"]);
});

test("a hostile query is just text", async () => {
  await search(pool, embedQuery, "'; drop table chunks; --", 3);
  const { rows } = await pool.query("select count(*)::int as n from chunks");
  expect(rows[0].n).toBeGreaterThan(0);
});
