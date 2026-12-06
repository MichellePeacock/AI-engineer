// Runs every question in questions.json through your answer() function and scores it.
// Wire up the imports to match your project.
const questions = require("./questions.json");

async function runEvals(answer) {
  let passed = 0;
  for (const q of questions) {
    const r = await answer(q.question);
    const ok = q.expect_idk
      ? r.sources.length === 0
      : r.sources.some((s) => s.doc_id === q.expect_doc) && r.answer.toLowerCase().includes(q.expect_text.toLowerCase());
    if (ok) passed++;
    console.log(`${ok ? "PASS" : "FAIL"}  ${q.question}`);
  }
  console.log(`\n${passed}/${questions.length} passed`);
  return passed;
}

module.exports = { runEvals };
