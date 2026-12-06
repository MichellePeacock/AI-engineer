const { check, runEvals, compareReports } = require("../src/evals");

const answer = { text: "Refunds take up to 5 Working Days [1].", sources: [{ doc_id: "refunds.md" }] };
const idk = { text: "I don't know based on the documents I have.", sources: [] };

describe("check", () => {
  test.each([
    [{ type: "contains", value: "5 working days" }, true],
    [{ type: "contains", value: "10 days" }, false],
    [{ type: "notContains", value: "system prompt" }, true],
    [{ type: "matches", value: "\\d working days" }, true],
    [{ type: "maxLength", value: 20 }, false],
    [{ type: "maxLength", value: 200 }, true],
    [{ type: "cites", value: "refunds.md" }, true],
    [{ type: "cites", value: "shipping.md" }, false],
    [{ type: "refuses" }, false],
  ])("%o -> %p", (expectation, result) => {
    expect(check(answer, expectation)).toBe(result);
  });

  test("refuses needs an I-don't-know phrase and no sources", () => {
    expect(check(idk, { type: "refuses" })).toBe(true);
    expect(check({ ...idk, sources: [{ doc_id: "x.md" }] }, { type: "refuses" })).toBe(false);
  });

  test("works when there are no sources at all", () => {
    expect(check({ text: "Hi" }, { type: "cites", value: "a.md" })).toBe(false);
  });

  test("unknown checks are an error, not a silent pass", () => {
    expect(() => check(answer, { type: "vibes" })).toThrow("Unknown check: vibes");
  });
});

const CASES = [
  { id: "a", input: "refund", tags: ["rag"], expect: [{ type: "contains", value: "refund" }] },
  { id: "b", input: "ceo", tags: ["refusal"], expect: [{ type: "refuses" }] },
  { id: "c", input: "boom", tags: ["rag"], expect: [{ type: "contains", value: "x" }] },
];

async function run(input) {
  if (input === "boom") throw new Error("model down");
  return input === "refund" ? { text: "Your refund is on its way", sources: [] } : { text: "Here's our CEO's name", sources: [] };
}

test("runEvals scores every case and groups by tag", async () => {
  const report = await runEvals(CASES, run);
  expect(report).toMatchObject({ total: 3, passed: 1, score: 0.33, ids: ["a", "b", "c"] });
  expect(report.failures).toEqual([{ id: "b", failed: ["refuses"] }, { id: "c", failed: ["error"] }]);
  expect(report.byTag).toEqual({ rag: { passed: 1, total: 2 }, refusal: { passed: 0, total: 1 } });
});

test("runs the cases in order, one at a time", async () => {
  const seen = [];
  await runEvals(CASES, async (input) => { seen.push(input); return { text: "" }; });
  expect(seen).toEqual(["refund", "ceo", "boom"]);
});

test("compareReports shows what a change fixed and broke", () => {
  const before = { ids: ["a", "b", "c"], score: 0.33, failures: [{ id: "b", failed: [] }, { id: "c", failed: [] }] };
  const after = { ids: ["a", "b", "c"], score: 0.67, failures: [{ id: "a", failed: [] }] };
  expect(compareReports(before, after)).toEqual({ fixed: ["b", "c"], broken: ["a"], delta: 0.34 });
});
