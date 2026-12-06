// Checks the shape of STORIES.md. Whether the stories are good is for your team and trainer to judge.
const fs = require("node:fs");
const path = require("node:path");

const text = fs.readFileSync(path.join(__dirname, "..", "STORIES.md"), "utf8");
const stories = text.split(/^## /m).slice(1).map((block) => ({ title: block.split("\n")[0], block }));

test("at least eight stories", () => {
  expect(stories.length).toBeGreaterThanOrEqual(8);
});

test.each(stories.map((s) => [s.title, s.block]))("%s is complete", (title, block) => {
  expect(title).toMatch(/^S\d+: \S/);
  expect(block).toMatch(/\*\*Priority:\*\* (Must|Should|Could|Won't)\b/);
  expect(block).toMatch(/As an? .+, I want .+, so that .+/);
  expect((block.match(/^- Given .+, when .+, then .+/gm) ?? []).length).toBeGreaterThanOrEqual(2);
});

test("every AI story says what happens when the AI fails, refuses or is unsure", () => {
  const ai = stories.filter((s) => /\*\*AI:\*\* yes/i.test(s.block));
  expect(ai.length).toBeGreaterThanOrEqual(1);
  for (const s of ai) expect(s.block).toMatch(/^- Given .*(fail|error|doesn't know|don't know|refuse|unsure|unavailable|timeout)/im);
});

test("scope is controlled: at least one Won't, and no more than half are Must", () => {
  const priorities = stories.map((s) => (s.block.match(/\*\*Priority:\*\* (\S+)/) ?? [])[1]);
  expect(priorities).toContain("Won't");
  expect(priorities.filter((p) => p === "Must").length).toBeLessThanOrEqual(Math.ceil(stories.length / 2));
});

test("story IDs are unique", () => {
  const ids = stories.map((s) => s.title.split(":")[0]);
  expect(new Set(ids).size).toBe(ids.length);
});
