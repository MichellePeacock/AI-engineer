const { PRICES } = require("./pricing");

// Monthly cost of an AI feature, from usage assumptions.
function estimateMonthly({ usersPerDay, requestsPerUser, inputTokens, outputTokens, model, days = 30 }) {
  const price = PRICES[model];
  if (!price) throw new Error(`No price for model ${model}`);
  const requests = usersPerDay * requestsPerUser * days;
  const perRequest = (inputTokens * price.input + outputTokens * price.output) / 1_000_000;
  return {
    requests,
    perRequest: Math.round(perRequest * 100000) / 100000,
    monthly: Math.round(requests * perRequest * 100) / 100,
  };
}

module.exports = { estimateMonthly };
