const { estimateTokens, estimateConversation, fitsContext, trimToFit, costOf } = require("../src/budget");

const msg = (role, chars) => ({ role, content: "x".repeat(chars) });

describe("estimateTokens", () => {
  test.each([["", 0], ["abcd", 1], ["abcde", 2]])("%p is about %i tokens", (text, n) => {
    expect(estimateTokens(text)).toBe(n);
  });
  test("400 characters is about 100 tokens", () => {
    expect(estimateTokens("x".repeat(400))).toBe(100);
  });
});

describe("estimateConversation", () => {
  test("adds the system prompt, the messages and 3 tokens per message", () => {
    const conversation = { system: "x".repeat(40), messages: [msg("user", 400), msg("assistant", 80)] };
    expect(estimateConversation(conversation)).toBe(10 + 100 + 20 + 6);
  });

  test("works without a system prompt", () => {
    expect(estimateConversation({ messages: [msg("user", 8)] })).toBe(2 + 3);
  });
});

describe("fitsContext", () => {
  const conversation = { messages: [msg("user", 4000)] }; // 1003 tokens
  test("leaves room for the reply", () => {
    expect(fitsContext(conversation, { contextWindow: 2000, maxOutput: 997 })).toBe(true);
    expect(fitsContext(conversation, { contextWindow: 2000, maxOutput: 998 })).toBe(false);
  });
});

describe("trimToFit", () => {
  const conversation = {
    system: "x".repeat(40),
    messages: [msg("user", 400), msg("assistant", 400), msg("user", 400), msg("assistant", 400), msg("user", 40)],
  };

  test("drops the oldest messages first and keeps the system prompt and the latest question", () => {
    const trimmed = trimToFit(conversation, { contextWindow: 300, maxOutput: 50 });
    expect(trimmed.system).toBe(conversation.system);
    expect(trimmed.messages).toEqual(conversation.messages.slice(2));
  });

  test("returns everything when it already fits", () => {
    expect(trimToFit(conversation, { contextWindow: 10000, maxOutput: 100 }).messages).toHaveLength(5);
  });

  test("never changes the original", () => {
    trimToFit(conversation, { contextWindow: 300, maxOutput: 50 });
    expect(conversation.messages).toHaveLength(5);
  });

  test("throws if the last message alone is too long", () => {
    expect(() => trimToFit({ messages: [msg("user", 4000)] }, { contextWindow: 500, maxOutput: 100 }))
      .toThrow("Message too long for the context window");
  });
});

describe("costOf", () => {
  test("prices input and output tokens separately", () => {
    expect(costOf({ input_tokens: 1_000_000, output_tokens: 100_000 }, "claude-sonnet-5-5")).toBeCloseTo(3);
  });
});
