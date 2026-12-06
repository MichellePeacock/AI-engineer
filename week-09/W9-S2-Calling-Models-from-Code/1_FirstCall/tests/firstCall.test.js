const Anthropic = require("@anthropic-ai/sdk");
const { askRaw, API_URL, ANTHROPIC_VERSION } = require("../src/raw");
const { ask } = require("../src/sdk");

const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const OK = {
  id: "msg_1", type: "message", role: "assistant", model: "claude-sonnet-5-5",
  content: [{ type: "text", text: "Hello" }, { type: "text", text: " there" }],
  stop_reason: "end_turn", usage: { input_tokens: 12, output_tokens: 3 },
};

describe("askRaw", () => {
  test("sends the request the API expects", async () => {
    const fetchImpl = jest.fn(async () => reply(OK));
    await askRaw("Hi", { apiKey: "sk-test", model: "claude-sonnet-5-5", fetchImpl });
    const [url, init] = fetchImpl.mock.calls[0];
    const headers = new Headers(init.headers);
    expect(url).toBe(API_URL);
    expect(init.method).toBe("POST");
    expect(headers.get("content-type")).toBe("application/json");
    expect(headers.get("anthropic-version")).toBe(ANTHROPIC_VERSION);
    expect(headers.get("authorization")).toBe("Bearer sk-test");
    expect(JSON.parse(init.body)).toEqual({ model: "claude-sonnet-5-5", max_tokens: 300, messages: [{ role: "user", content: "Hi" }] });
  });

  test("returns the text, usage and stop reason", async () => {
    const out = await askRaw("Hi", { apiKey: "sk-test", model: "m", fetchImpl: async () => reply(OK) });
    expect(out).toEqual({ text: "Hello there", usage: { input_tokens: 12, output_tokens: 3 }, stopReason: "end_turn" });
  });

  test("explains API errors", async () => {
    const fetchImpl = async () => reply({ type: "error", error: { type: "authentication_error", message: "invalid x-api-key" } }, 401);
    await expect(askRaw("Hi", { apiKey: "bad", model: "m", fetchImpl })).rejects.toThrow("Claude API error 401: invalid x-api-key");
  });

  test("refuses to run without a key, before calling fetch", async () => {
    const fetchImpl = jest.fn();
    await expect(askRaw("Hi", { model: "m", fetchImpl })).rejects.toThrow("ANTHROPIC_API_KEY is not set");
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe("ask (SDK)", () => {
  test("gives the same answer shape through the SDK", async () => {
    const fetch = jest.fn(async () => reply(OK));
    const client = new Anthropic({ apiKey: "sk-test", fetch, maxRetries: 0 });
    const out = await ask("Hi", { client, model: "claude-sonnet-5-5" });
    expect(out).toEqual({ text: "Hello there", usage: { input_tokens: 12, output_tokens: 3 }, stopReason: "end_turn" });
    expect(JSON.parse(fetch.mock.calls[0][1].body).messages).toEqual([{ role: "user", content: "Hi" }]);
  });
});
