const router = require("express").Router();
const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { signToken } = require("../auth");

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

router.post("/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || !EMAIL.test(email)) return res.status(400).json({ error: "Enter a valid email address" });
  if (typeof password !== "string" || password.length < 12) return res.status(400).json({ error: "Use at least 12 characters" });
  if (await User.findOne({ where: { email: email.toLowerCase() } })) return res.status(409).json({ error: "That email is already registered" });
  const user = await User.create({ email: email.toLowerCase(), password });
  res.status(201).json({ user, token: signToken(user) });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = typeof email === "string"
    ? await User.scope("withPassword").findOne({ where: { email: email.toLowerCase() } })
    : null;
  if (!user || typeof password !== "string" || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  res.json({ user, token: signToken(user) });
});

module.exports = router;
