const figlet = require("figlet");

const text = process.env.BANNER_TEXT ?? "Hello, npm!";

console.log(figlet.textSync(text));
