// Model calls fail: rate limits, overloads, timeouts. Your app shouldn't.

// TODO 1: withTimeout(promise, ms) resolves or rejects like the promise, unless ms passes first,
//   in which case it rejects with new Error(`Timed out after ${ms}ms`).
//   Clear the timer either way, so it doesn't keep Node running.
function withTimeout(promise, ms) {
  return promise;
}

// TODO 2: isRetryable(err) is true for errors worth trying again:
//   err.status 429 (rate limited), 529 (overloaded) or any 5xx, or a timeout (err.message starts with "Timed out").
//   400, 401, 403 and 404 are your fault or a config problem: retrying won't help.
function isRetryable(err) {
  return false;
}

// TODO 3: callWithRetry(fn, { retries = 2, baseDelayMs = 250, sleep })
//   Call fn(). If it throws a retryable error and you have retries left, wait and try again.
//   Wait baseDelayMs x 2^attempt (250, 500, 1000...), unless the error has a retry-after header in seconds
//   (err.headers?.["retry-after"]), in which case wait that many seconds instead.
//   Non-retryable errors, or running out of retries, rethrow the last error.
//   sleep(ms) is passed in so tests don't have to wait.
async function callWithRetry(fn, { retries = 2, baseDelayMs = 250, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  return fn();
}

// TODO 4: safeAiCall({ call, fallback, timeoutMs = 15000, retries = 2, sleep })
//   Runs call() with a timeout, inside callWithRetry.
//   Success: { ok: true, value }
//   Failure: { ok: false, value: fallback, error: err.message }. It never throws, so the page always gets an answer.
async function safeAiCall({ call, fallback, timeoutMs = 15000, retries = 2, sleep } = {}) {
  return { ok: true, value: await call() };
}

module.exports = { withTimeout, isRetryable, callWithRetry, safeAiCall };
