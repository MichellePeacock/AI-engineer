const { estimateMonthly } = require("../src/estimate");

test("works out requests, cost per request and cost per month", () => {
  const r = estimateMonthly({ usersPerDay: 100, requestsPerUser: 2, inputTokens: 2000, outputTokens: 300, model: "claude-sonnet-5-5" });
  expect(r.requests).toBe(6000);
  expect(r.perRequest).toBeCloseTo(0.007);
  expect(r.monthly).toBe(42);
});

test("refuses unknown models", () => {
  expect(() => estimateMonthly({ usersPerDay: 1, requestsPerUser: 1, inputTokens: 1, outputTokens: 1, model: "gpt-x" })).toThrow("No price");
});
