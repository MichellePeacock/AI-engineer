const { buildPrompt } = require("../src/buildPrompt");

const full = {
  role: "a senior B2B copywriter",
  task: "Write three subject lines for our launch email.",
  context: "The product is a bookkeeping app for UK sole traders.",
  format: "A numbered list",
  constraints: ["Under 50 characters each", "UK English"],
};

test("needs a role and a task", () => {
  expect(() => buildPrompt({ task: "x" })).toThrow("role is required");
  expect(() => buildPrompt({ role: "  ", task: "x" })).toThrow("role is required");
  expect(() => buildPrompt({ role: "x" })).toThrow("task is required");
});

test("builds the system prompt in R-C-F-C order", () => {
  const { system } = buildPrompt(full);
  expect(system).toBe(
    "You are a senior B2B copywriter.\n\n" +
    "<context>\nThe product is a bookkeeping app for UK sole traders.\n</context>\n\n" +
    "Format: A numbered list\n\n" +
    "Rules:\n- Under 50 characters each\n- UK English"
  );
});

test("the task is the final user message", () => {
  const { messages } = buildPrompt(full);
  expect(messages).toEqual([{ role: "user", content: full.task }]);
});

test("leaves out parts that weren't given", () => {
  const { system } = buildPrompt({ role: "a tutor", task: "Explain tokens." });
  expect(system).toBe("You are a tutor.");
  expect(system).not.toMatch(/undefined|Rules|Format|context/);
});

test("turns few-shot examples into alternating turns", () => {
  const { messages } = buildPrompt({
    ...full,
    examples: [
      { input: "Product: invoicing app", output: "1. Get paid faster" },
      { input: "Product: payroll app", output: "1. Payday, sorted" },
    ],
  });
  expect(messages.map((m) => m.role)).toEqual(["user", "assistant", "user", "assistant", "user"]);
  expect(messages[1].content).toBe("1. Get paid faster");
  expect(messages.at(-1).content).toBe(full.task);
});
