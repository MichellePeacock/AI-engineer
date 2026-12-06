// A free, offline "embedding": hashes each word into one of 256 buckets.
// It only matches shared words, so "car" and "automobile" score 0. Real embedding models
// (like Voyage) learn meaning, so they'd score those two as close. Good enough to learn with.
const DIM = 256;
const STOP = new Set("a an and are as at be by can do does for from has have how i if in is it its my of on or our that the their this to was we what when where which who will with you your".split(" "));

function hash(word) {
  let h = 2166136261;
  for (const ch of word) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h % DIM;
}

function words(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((w) => !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));
}

function embedOne(text) {
  const v = new Array(DIM).fill(0);
  for (const w of words(text)) v[hash(w)] += 1;
  const len = Math.hypot(...v) || 1;
  return v.map((x) => x / len);
}

// Same signature as a real embedding API: many texts in, one vector per text out
async function localEmbed(texts) {
  return texts.map(embedOne);
}

module.exports = { localEmbed, embedOne, DIM };
