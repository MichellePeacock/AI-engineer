// Checks your CLAUDE.md has the parts Claude Code needs. It doesn't check that they're true: you do that.
const fs = require("node:fs");
const path = require("node:path");

const file = path.join(__dirname, "..", "CLAUDE.md");

test("CLAUDE.md exists", () => {
  expect(fs.existsSync(file)).toBe(true);
});

describe("CLAUDE.md content", () => {
  const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";

  test.each(["## Commands", "## Architecture", "## Conventions", "## Testing", "## Security rules"])("has a %s section", (heading) => {
    expect(text).toContain(heading);
  });

  test("tells Claude how to run the tests", () => {
    expect(text).toMatch(/npm test/);
  });

  test("has at least three security rules", () => {
    const section = text.split("## Security rules")[1] ?? "";
    expect((section.match(/^- \S/gm) ?? []).length).toBeGreaterThanOrEqual(3);
  });

  test("is short enough to be read every session (under 80 lines)", () => {
    expect(text.split("\n").length).toBeLessThan(80);
  });

  test("contains no placeholders from the template", () => {
    expect(text).not.toMatch(/\(Two or three lines|\(What must never|Install:\s*$/m);
  });
});
