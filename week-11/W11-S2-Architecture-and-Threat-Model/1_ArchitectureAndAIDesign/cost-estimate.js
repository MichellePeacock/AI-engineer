const inputs = require("./cost-inputs.json");
const { estimateMonthly } = require("./src/estimate");

console.log(`${inputs.usersPerDay} users a day x ${inputs.requestsPerUser} requests, ${inputs.inputTokens} tokens in and ${inputs.outputTokens} out\n`);
for (const model of inputs.models) {
  const r = estimateMonthly({ ...inputs, model });
  console.log(`${model.padEnd(20)} $${r.perRequest.toFixed(5)} per request   $${r.monthly.toFixed(2)} a month`);
}
