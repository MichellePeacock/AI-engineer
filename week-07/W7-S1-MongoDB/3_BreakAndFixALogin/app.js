const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("./models/user");

const app = express();
app.use(express.json());

app.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};

  // TODO 1: reject anything that isn't a string with 400 { error: "Invalid input" }

  // VULNERABLE: the password is checked inside the query, and whatever the
  // client sent (including an object like { "$ne": null }) goes straight into the filter.
  // TODO 3: find the user by email only, then check bcrypt.compare(password, user.password)
  const user = await User.findOne({ email, password });

  if (!user) return res.status(401).json({ error: "Invalid email or password" });
  res.json({ message: `Welcome, ${user.email}`, role: user.role });
});

module.exports = app;
