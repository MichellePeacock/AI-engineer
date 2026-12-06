const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { scan } = require("../src/scan");

// The bad fixture's committed .env is stored as env.committed (tools refuse to write real .env files),
// so copy the fixtures somewhere temporary and give it its real name.
const fixtures = fs.mkdtempSync(path.join(os.tmpdir(), "prelaunch-"));
fs.cpSync(path.join(__dirname, "..", "fixtures"), fixtures, { recursive: true });
fs.renameSync(path.join(fixtures, "bad", "client", "env.committed"), path.join(fixtures, "bad", "client", ".env"));

test("finds every planted problem", () => {
  const rules = scan(path.join(fixtures, "bad")).map((f) => f.rule).sort();
  expect(rules).toEqual([
    "cors-any-origin", "env-file-committed", "html-unsanitised", "logs-headers", "secret-anthropic-key",
    "secret-in-vite-var", "skipped-test", "sql-template-string", "token-in-localstorage",
  ]);
});

test("reports file and line", () => {
  const sql = scan(path.join(fixtures, "bad")).find((f) => f.rule === "sql-template-string");
  expect(sql).toMatchObject({ file: "server/app.js", line: 4, severity: "high" });
});

test("the fixed versions are clean", () => {
  expect(scan(path.join(fixtures, "good"))).toEqual([]);
});

// Add a rule of your own to src/rules.js, plant an example in fixtures/bad, and add a test for it here.
