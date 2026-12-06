const fs = require("node:fs");
const path = require("node:path");
const { releaseNotes } = require("../release-notes/scripts/release-notes");

const dir = path.join(__dirname, "..", "release-notes");
const skill = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
const front = (skill.match(/^---\n([\s\S]*?)\n---/) ?? [])[1] ?? "";
const field = (name) => (front.match(new RegExp(`^${name}:\\s*(.+)$`, "m")) ?? [])[1]?.trim();

describe("SKILL.md", () => {
  test("has a name that matches its folder", () => {
    expect(field("name")).toBe("release-notes");
  });

  test("has a description that says what it does and when to use it", () => {
    const description = field("description") ?? "";
    expect(description).not.toBe("TODO");
    expect(description.length).toBeGreaterThan(40);
    expect(description.length).toBeLessThan(1024);
    expect(description.toLowerCase()).toMatch(/use (this )?when|use it when|when the user/);
  });

  test("the instructions point Claude at the script", () => {
    expect(skill).toContain("scripts/release-notes.js");
    expect(skill).not.toMatch(/TODO/);
  });
});

describe("release-notes.js", () => {
  const log = fs.readFileSync(path.join(dir, "examples", "sample-log.txt"), "utf8");

  test("groups commits by type", () => {
    expect(releaseNotes(log)).toBe(
      "## Features\n- cancel a booking\n- search bookings by guest name\n\n" +
      "## Fixes\n- stop double bookings when two users book at once\n\n" +
      "## Documentation\n- add API contract for search\n\n" +
      "## Other\n- chore: update dependencies"
    );
  });

  test("leaves out empty groups", () => {
    expect(releaseNotes("abc1234 fix: a bug\n")).toBe("## Fixes\n- a bug");
  });
});
