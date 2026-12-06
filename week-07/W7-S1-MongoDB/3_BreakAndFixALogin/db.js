const mongoose = require("mongoose");

// TODO 2: turn on filter sanitising, so $-keys in query filters are treated as plain values
// mongoose.set("sanitizeFilter", true);

const uri = process.env.NODE_ENV === "test" ? process.env.MONGODB_URI_TEST : process.env.MONGODB_URI;

module.exports = { connect: () => mongoose.connect(uri), disconnect: () => mongoose.disconnect() };
