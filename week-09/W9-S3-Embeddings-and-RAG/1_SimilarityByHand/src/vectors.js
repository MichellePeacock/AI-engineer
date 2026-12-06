// TODO 1: the dot product of two vectors of the same length.
//   Throw new Error("Vectors must be the same length") if they aren't.
function dot(a, b) {
  return 0;
}

// TODO 2: cosine similarity: dot(a, b) divided by (length of a times length of b).
//   The length of a vector is Math.hypot(...v). Return 0 if either vector is all zeros.
//   1 means pointing the same way, 0 means unrelated, -1 means opposite.
function cosine(a, b) {
  return 0;
}

// TODO 3: the k items whose vector is most similar to the query vector, best first.
//   items look like { id, vector }; return [{ id, score }].
function topK(queryVector, items, k = 3) {
  return [];
}

module.exports = { dot, cosine, topK };
