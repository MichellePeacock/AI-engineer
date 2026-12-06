const { withTimeout, isRetryable, callWithRetry, safeAiCall } = require("../src/resilience");

const apiError = (status, headers) => Object.assign(new Error(`HTTP ${status}`), { status, headers });
const never = () => new Promise(() => {});

describe("withTimeout", () => {
  test("passes results and errors through", async () => {
    await expect(withTimeout(Promise.resolve(42), 100)).resolves.toBe(42);
    await expect(withTimeout(Promise.reject(new Error("boom")), 100)).rejects.toThrow("boom");
  });
  test("gives up after the timeout", async () => {
    await expect(withTimeout(never(), 20)).rejects.toThrow("Timed out after 20ms");
  });
});

test.each([[429, true], [529, true], [500, true], [503, true], [400, false], [401, false], [403, false], [404, false]])(
  "status %i retryable: %p", (status, expected) => {
    expect(isRetryable(apiError(status))).toBe(expected);
  });

test("timeouts are retryable; ordinary bugs aren't", () => {
  expect(isRetryable(new Error("Timed out after 100ms"))).toBe(true);
  expect(isRetryable(new TypeError("x is undefined"))).toBe(false);
});

describe("callWithRetry", () => {
  test("retries with exponential backoff, then succeeds", async () => {
    const sleep = jest.fn(async () => {});
    const fn = jest.fn().mockRejectedValueOnce(apiError(529)).mockRejectedValueOnce(apiError(429)).mockResolvedValue("ok");
    await expect(callWithRetry(fn, { retries: 2, baseDelayMs: 100, sleep })).resolves.toBe("ok");
    expect(sleep.mock.calls.map((c) => c[0])).toEqual([100, 200]);
  });

  test("respects retry-after", async () => {
    const sleep = jest.fn(async () => {});
    const fn = jest.fn().mockRejectedValueOnce(apiError(429, { "retry-after": "3" })).mockResolvedValue("ok");
    await callWithRetry(fn, { sleep });
    expect(sleep).toHaveBeenCalledWith(3000);
  });

  test("doesn't retry errors that won't get better", async () => {
    const fn = jest.fn().mockRejectedValue(apiError(400));
    await expect(callWithRetry(fn, { sleep: async () => {} })).rejects.toThrow("HTTP 400");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  test("gives up after the last retry", async () => {
    const fn = jest.fn().mockRejectedValue(apiError(529));
    await expect(callWithRetry(fn, { retries: 2, sleep: async () => {} })).rejects.toThrow("HTTP 529");
    expect(fn).toHaveBeenCalledTimes(3);
  });
});

describe("safeAiCall", () => {
  test("returns the value when it works", async () => {
    expect(await safeAiCall({ call: async () => "answer", fallback: "sorry" })).toEqual({ ok: true, value: "answer" });
  });

  test("returns the fallback instead of throwing", async () => {
    const r = await safeAiCall({ call: async () => { throw apiError(401); }, fallback: "The assistant is unavailable right now.", sleep: async () => {} });
    expect(r).toEqual({ ok: false, value: "The assistant is unavailable right now.", error: "HTTP 401" });
  });

  test("times out slow calls, retrying them first", async () => {
    const call = jest.fn(never);
    const r = await safeAiCall({ call, fallback: "slow", timeoutMs: 10, retries: 1, sleep: async () => {} });
    expect(r).toMatchObject({ ok: false, value: "slow", error: "Timed out after 10ms" });
    expect(call).toHaveBeenCalledTimes(2);
  });
});
