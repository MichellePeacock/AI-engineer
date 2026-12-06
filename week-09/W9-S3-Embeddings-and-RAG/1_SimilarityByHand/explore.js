// Try it: node explore.js "how long do refunds take"
const { localEmbed } = require("./src/localEmbed");
const { topK } = require("./src/vectors");

const sentences = [
  "Refunds are processed within 5 working days.",
  "Standard delivery takes 3 to 5 working days.",
  "Our support team answers emails on weekdays.",
  "The car would not start this morning.",
  "My automobile broke down on the motorway.",
];

(async () => {
  const query = process.argv.slice(2).join(" ") || "how long do refunds take";
  const [q, ...vectors] = await localEmbed([query, ...sentences]);
  const items = sentences.map((s, i) => ({ id: s, vector: vectors[i] }));
  for (const { id, score } of topK(q, items, 5)) console.log(score.toFixed(3), id);
})();
