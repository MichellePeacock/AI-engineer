const fs = require("node:fs");
const path = require("node:path");
const { checkEmail } = require("./src/checks");

const dir = path.join(__dirname, "emails");
for (const file of fs.readdirSync(dir).sort()) {
  const flags = checkEmail(fs.readFileSync(path.join(dir, file), "utf8"));
  console.log(`${file.padEnd(20)} ${flags.length ? flags.join(", ") : "no flags"}`);
}
