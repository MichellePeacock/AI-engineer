const { dot, cosine, topK } = require("../src/vectors");
const { localEmbed } = require("../src/localEmbed");

test("dot product", () => {
  expect(dot([1, 2, 3], [4, 5, 6])).toBe(32);
  expect(() => dot([1, 2], [1, 2, 3])).toThrow("Vectors must be the same length");
});

test("cosine similarity", () => {
  expect(cosine([1, 0], [2, 0])).toBeCloseTo(1);
  expect(cosine([1, 0], [0, 3])).toBeCloseTo(0);
  expect(cosine([1, 1], [-1, -1])).toBeCloseTo(-1);
  expect(cosine([3, 4], [4, 3])).toBeCloseTo(24 / 25);
  expect(cosine([0, 0], [1, 1])).toBe(0);
});

test("topK returns the closest items, best first", () => {
  const items = [
    { id: "east", vector: [1, 0] },
    { id: "north", vector: [0, 1] },
    { id: "north-east", vector: [1, 1] },
  ];
  const result = topK([1, 0.2], items, 2);
  expect(result.map((r) => r.id)).toEqual(["east", "north-east"]);
  expect(result[0].score).toBeGreaterThan(result[1].score);
});

test("topK works with real sentences", async () => {
  const docs = ["Refunds are processed within 5 working days.", "Standard delivery takes 3 to 5 working days.", "Live chat is open on weekdays."];
  const [q, ...vectors] = await localEmbed(["When will I get my refund?", ...docs]);
  const [best] = topK(q, docs.map((d, i) => ({ id: d, vector: vectors[i] })), 1);
  expect(best.id).toBe(docs[0]);
});
