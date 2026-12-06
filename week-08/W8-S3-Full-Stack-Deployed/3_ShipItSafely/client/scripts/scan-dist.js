// Looks through the built site for secrets. Run after npm run build: npm run scan
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const ENV_FILES = [".env", ".env.local", ".env.production", "../server/.env"];
const SECRET_NAME = /(KEY|SECRET|TOKEN|PASSWORD)/i;
const PATTERNS = [/sk-[A-Za-z0-9_-]{20,}/, /AKIA[0-9A-Z]{16}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/];

if (!existsSync(DIST)) {
  console.error("No dist folder. Run npm run build first.");
  process.exit(2);
}

// Values of any secret-looking variable in the env files
const secrets = [];
for (const file of ENV_FILES) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (match && SECRET_NAME.test(match[1]) && match[2].length >= 8) secrets.push({ name: match[1], value: match[2], file });
  }
}

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    statSync(path).isDirectory() ? walk(path) : files.push(path);
  }
})(DIST);

let leaks = 0;
for (const path of files) {
  const text = readFileSync(path, "utf8");
  for (const s of secrets) {
    if (text.includes(s.value)) {
      console.log(`LEAK: ${s.name} from ${s.file} is in ${path}`);
      leaks++;
    }
  }
  for (const p of PATTERNS) {
    if (p.test(text)) {
      console.log(`LEAK: something that looks like a key (${p}) is in ${path}`);
      leaks++;
    }
  }
}

console.log(leaks ? `\n${leaks} leak(s) found in ${files.length} files.` : `No secrets found in ${files.length} files.`);
process.exit(leaks ? 1 : 0);
