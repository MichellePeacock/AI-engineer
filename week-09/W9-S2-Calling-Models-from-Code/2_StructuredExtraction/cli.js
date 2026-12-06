const { triage } = require("./src/triage");

const email = process.argv.slice(2).join(" ") ||
  "From: priya@shopfront.co.uk\nSubject: Can't take payments!!\nSince this morning every card payment fails with error 502. We're losing sales.";

triage(email).then(({ ticket, usage }) => console.log(ticket, usage)).catch((err) => console.error(err.message));
