// Runs the cases against a pretend assistant. Swap fakeAssistant for your real feature.
const cases = require("./evals/cases.json");
const { runEvals } = require("./src/evals");

async function fakeAssistant(input) {
  if (/refund/i.test(input)) return { text: "Refunds take up to 5 working days [1].", sources: [{ doc_id: "refunds.md" }] };
  if (/next-day/i.test(input)) return { text: "Next-day delivery is 6.99 [1].", sources: [{ doc_id: "shipping.md" }] };
  return { text: "I don't know based on the documents I have.", sources: [] };
}

runEvals(cases, fakeAssistant).then((report) => {
  console.log(`Score: ${report.passed}/${report.total} (${Math.round(report.score * 100)}%)`);
  for (const [tag, r] of Object.entries(report.byTag)) console.log(`  ${tag}: ${r.passed}/${r.total}`);
  for (const f of report.failures) console.log(`  FAIL ${f.id}: ${f.failed.join(", ")}`);
});
