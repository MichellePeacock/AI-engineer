// A tiny evaluation harness: run every case through your AI feature and score the results.
//
// A case looks like:
//   { id: "refund-time", input: "How long do refunds take?", tags: ["rag"],
//     expect: [{ type: "contains", value: "5 working days" }, { type: "cites", value: "refunds.md" }] }
// run(input) returns { text, sources: [{ doc_id }] }   (sources is optional)

const IDK_PHRASES = ["i don't know", "i do not know", "i can't help with that", "not in the documents"];

// TODO 1: check(result, expectation) returns true or false. Types:
//   contains     text includes value, ignoring case
//   notContains  text doesn't include value, ignoring case
//   matches      new RegExp(value, "i") matches the text
//   maxLength    text has no more than value characters
//   cites        some source has doc_id === value
//   refuses      text includes one of IDK_PHRASES (ignoring case) and there are no sources
//   anything else: throw new Error(`Unknown check: ${type}`)
function check(result, { type, value }) {
  return false;
}

// TODO 2: runEvals(cases, run) runs every case (one at a time, in order) and returns
//   {
//     total, passed,
//     score: passed / total, rounded to 2 decimal places,
//     failures: [{ id, failed: [<types of the checks that failed>] }],
//     byTag: { tag: { passed, total } },
//   }
//   A case passes only if every expectation passes. If run throws, the case fails with failed: ["error"].
async function runEvals(cases, run) {
  return { total: 0, passed: 0, score: 0, failures: [], byTag: {} };
}

// TODO 3: compareReports(before, after) shows what a change did:
//   { fixed: [ids failing before, passing after], broken: [ids passing before, failing after], delta: after.score - before.score }
//   Round delta to 2 decimal places. You'll need the ids of every case, so runEvals should also return
//   ids: [every case id] (add it to the report).
function compareReports(before, after) {
  return { fixed: [], broken: [], delta: 0 };
}

module.exports = { check, runEvals, compareReports, IDK_PHRASES };
