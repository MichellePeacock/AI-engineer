const fs = require("fs/promises");
const path = require("path");

const FILE = path.join(__dirname, "messages.json");

// TODO 1: listMessages()
// Read FILE, JSON.parse it and return the array.
// If the file doesn't exist (error.code === "ENOENT"), return [].
// Any other error should be re-thrown.
async function listMessages() {
}

// TODO 2: addMessage(text)
// Read the current messages, push { text, at: new Date().toISOString() },
// write the array back with JSON.stringify(messages, null, 2), and return the new message.
async function addMessage(text) {
}

module.exports = { listMessages, addMessage };
