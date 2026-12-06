const { validateNote } = require("../validateNote");

describe("validateNote: the note itself", () => {
  test.each([null, undefined, "a string", 42])("rejects %p", (note) => {
    expect(validateNote(note)).toEqual({ valid: false, errors: ["Note must be an object"] });
  });
});

describe("validateNote: title", () => {
  test("accepts a normal title", () => {
    expect(validateNote({ title: "Shopping" })).toEqual({ valid: true, errors: [] });
  });

  test("requires a title", () => {
    expect(validateNote({}).errors).toContain("Title is required");
  });

  test.each(["", "   ", 42, null])("treats %p as a missing title", (title) => {
    expect(validateNote({ title }).errors).toContain("Title is required");
  });

  test("accepts exactly 100 characters", () => {
    expect(validateNote({ title: "a".repeat(100) }).valid).toBe(true);
  });

  test("rejects 101 characters", () => {
    expect(validateNote({ title: "a".repeat(101) }).errors).toContain("Title must be 100 characters or fewer");
  });

  test("keeps a script tag as plain text: valid, and not changed", () => {
    const note = { title: "<script>alert(1)</script>" };
    expect(validateNote(note).valid).toBe(true);
    expect(note.title).toBe("<script>alert(1)</script>");
  });
});

describe("validateNote: body", () => {
  // TODO: write these tests FIRST, watch each one fail, then make it pass.
  // - a missing body is fine
  // - a string body is fine
  // - a non-string body gives "Body must be text"
  // - 5000 characters is fine; 5001 gives "Body must be 5000 characters or fewer"
  // - a note with a bad title AND a bad body returns both errors
});
