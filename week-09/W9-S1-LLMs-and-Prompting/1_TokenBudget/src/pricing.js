// Prices in US dollars per million tokens, from claude.com/pricing (checked October 2026).
// Prices change: check the pricing page before you rely on these numbers.
const PRICES = {
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "claude-haiku-4-5": { input: 1, output: 5 },
};

function costOf(usage, model) {
  const price = PRICES[model];
  if (!price) throw new Error(`No price for model ${model}`);
  return (usage.input_tokens * price.input + usage.output_tokens * price.output) / 1_000_000;
}

module.exports = { PRICES, costOf };
