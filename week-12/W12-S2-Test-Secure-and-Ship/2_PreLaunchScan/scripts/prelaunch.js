// Usage: npm run scan -- ../path/to/your/repo
const path = require("node:path");
const { scan } = require("../src/scan");

const dir = path.resolve(process.argv[2] ?? ".");
const findings = scan(dir);
const order = { high: 0, medium: 1, low: 2 };
findings.sort((a, b) => order[a.severity] - order[b.severity]);

for (const f of findings) console.log(`${f.severity.toUpperCase().padEnd(6)} ${f.file}${f.line ? `:${f.line}` : ""}  ${f.message} [${f.rule}]`);
const high = findings.filter((f) => f.severity === "high").length;
console.log(`\n${findings.length} finding(s), ${high} high. ${high ? "Fix the high ones before launch." : "No high findings."}`);
process.exit(high ? 1 : 0);
