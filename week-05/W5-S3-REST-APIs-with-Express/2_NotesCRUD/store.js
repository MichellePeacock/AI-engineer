// Reads and writes notes in a JSON file.
// NOTES_FILE lets tests use a temporary file instead of data/notes.json.
const fs = require("fs/promises");
const path = require("path");

function file() {
  return process.env.NOTES_FILE ?? path.join(__dirname, "data", "notes.json");
}

async function readNotes() {
  try {
    return JSON.parse(await fs.readFile(file(), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeNotes(notes) {
  await fs.mkdir(path.dirname(file()), { recursive: true });
  await fs.writeFile(file(), JSON.stringify(notes, null, 2));
}

module.exports = { readNotes, writeNotes };
