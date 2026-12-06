// Checks the Claude Code permissions you write in templates/claude/settings.json
const settings = require("../templates/claude/settings.json");

const { allow = [], deny = [] } = settings.permissions ?? {};

test("lets Claude run the tests without asking", () => {
  expect(allow.some((rule) => /^Bash\(npm (run )?test/.test(rule))).toBe(true);
});

test("stops Claude reading secrets", () => {
  expect(deny.some((rule) => /^Read\(.*\.env/.test(rule))).toBe(true);
});

test("stops Claude sending data to the internet from the shell", () => {
  expect(deny.some((rule) => /^Bash\(curl/.test(rule))).toBe(true);
  expect(deny.some((rule) => /^Bash\(wget/.test(rule))).toBe(true);
});

test("stops destructive commands", () => {
  expect(deny.some((rule) => /^Bash\(rm -rf/.test(rule))).toBe(true);
  expect(deny.some((rule) => /^Bash\(git push/.test(rule))).toBe(true);
});

test("never allows everything", () => {
  expect(allow).not.toContain("Bash");
  expect(allow).not.toContain("Bash(*)");
});
