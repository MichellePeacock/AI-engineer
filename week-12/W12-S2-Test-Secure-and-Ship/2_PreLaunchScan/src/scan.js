const fs = require("node:fs");
const path = require("node:path");
const { RULES } = require("./rules");

const SKIP = new Set(["node_modules", ".git", "dist", "coverage"]);

function listFiles(dir, root = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, root));
    else out.push(path.relative(root, full).split(path.sep).join("/"));
  }
  return out;
}

// Returns findings: [{ rule, severity, message, file, line }]
function scan(dir, rules = RULES) {
  const findings = [];
  for (const file of listFiles(dir)) {
    for (const rule of rules) {
      if (rule.path) {
        if (rule.path.test(file)) findings.push({ rule: rule.id, severity: rule.severity, message: rule.message, file, line: 0 });
        continue;
      }
      if (!rule.files.test(file)) continue;
      const text = fs.readFileSync(path.join(dir, file), "utf8");
      if (rule.file) {
        if (rule.file(text)) findings.push({ rule: rule.id, severity: rule.severity, message: rule.message, file, line: 0 });
        continue;
      }
      text.split("\n").forEach((content, i) => {
        if (rule.line.test(content)) findings.push({ rule: rule.id, severity: rule.severity, message: rule.message, file, line: i + 1 });
      });
    }
  }
  return findings;
}

module.exports = { scan, listFiles };
