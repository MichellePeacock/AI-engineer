const { chunkText } = require("../src/chunk");

const words = (n, from = 1) => Array.from({ length: n }, (_, i) => `w${i + from}`).join(" ");

test("short text is one chunk, with whitespace tidied", () => {
  expect(chunkText("  one   two\nthree ", { maxWords: 10, overlap: 2 })).toEqual(["one two three"]);
});

test("empty text gives no chunks", () => {
  expect(chunkText("   ")).toEqual([]);
});

test("long text becomes overlapping chunks", () => {
  const chunks = chunkText(words(250), { maxWords: 100, overlap: 20 });
  expect(chunks).toHaveLength(3);
  expect(chunks[0]).toBe(words(100, 1));
  expect(chunks[1]).toBe(words(100, 81));
  expect(chunks[2]).toBe(words(90, 161));
});

test("no tiny duplicate chunk at the end", () => {
  expect(chunkText(words(100), { maxWords: 100, overlap: 20 })).toHaveLength(1);
  expect(chunkText(words(180), { maxWords: 100, overlap: 20 })).toHaveLength(2);
});

test("overlap must be smaller than the chunk", () => {
  expect(() => chunkText("a b c", { maxWords: 10, overlap: 10 })).toThrow("overlap must be smaller than maxWords");
});
