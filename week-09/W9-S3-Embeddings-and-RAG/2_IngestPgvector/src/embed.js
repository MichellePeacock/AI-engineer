const { localEmbed, DIM: LOCAL_DIM } = require("./localEmbed");
const { voyageEmbed } = require("./voyage");

// Use Voyage if there's a key, otherwise the local embedder.
// The vector column must match: 1024 numbers for voyage-4-lite, 256 for the local one.
const useVoyage = Boolean(process.env.VOYAGE_API_KEY);

module.exports = {
  embed: useVoyage ? (texts) => voyageEmbed(texts) : localEmbed,
  embedQuery: useVoyage ? (text) => voyageEmbed([text], { inputType: "query" }).then(([v]) => v) : (text) => localEmbed([text]).then(([v]) => v),
  DIM: useVoyage ? 1024 : LOCAL_DIM,
};
