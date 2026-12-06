const { listMessages, addMessage } = require("./store");

const [command, ...rest] = process.argv.slice(2);

function usage() {
  console.log("Usage:");
  console.log('  node cli.js add "your message"');
  console.log("  node cli.js list");
}

async function main() {
  // TODO 3: if command is "add", join rest into one string, reject it if empty,
  //         then await addMessage and print a confirmation
  // TODO 4: if command is "list", await listMessages and print each one numbered: 1. hello
  // TODO 5: otherwise print usage() and process.exit(1)
}

main().catch((error) => {
  console.error("Something went wrong:", error.message);
  process.exit(1);
});
