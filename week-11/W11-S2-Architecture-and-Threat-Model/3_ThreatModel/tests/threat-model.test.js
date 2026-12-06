const fs = require("node:fs");
const path = require("node:path");

const text = fs.readFileSync(path.join(__dirname, "..", "THREAT-MODEL.md"), "utf8");
const rows = text.split("\n")
  .filter((l) => /^\|\s*T\d+\s*\|/.test(l))
  .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
const STRIDE = ["Spoofing", "Tampering", "Repudiation", "Information disclosure", "Denial of service", "Elevation of privilege"];
const LEVELS = ["Low", "Medium", "High"];

test("at least 10 threats, with IDs T1, T2...", () => {
  expect(rows.length).toBeGreaterThanOrEqual(10);
});

test("every threat is complete", () => {
  for (const [id, component, threat, category, likelihood, impact, control, issue] of rows) {
    expect({ id, ok: Boolean(component && threat && control) }).toEqual({ id, ok: true });
    expect(STRIDE.includes(category) || /^LLM(0[1-9]|10)$/.test(category)).toBe(true);
    expect(LEVELS).toContain(likelihood);
    expect(LEVELS).toContain(impact);
    expect(issue).toMatch(/^#\d+$/);
  }
});

test("covers at least four STRIDE categories and three LLM risks", () => {
  const categories = new Set(rows.map((r) => r[3]));
  expect(STRIDE.filter((c) => categories.has(c)).length).toBeGreaterThanOrEqual(4);
  expect([...categories].filter((c) => c.startsWith("LLM")).length).toBeGreaterThanOrEqual(3);
});

test("the example row has been removed", () => {
  expect(text).not.toMatch(/^\|\s*EX\s*\|/m);
});
