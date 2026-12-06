const router = require("express").Router();
const bcrypt = require("bcryptjs");
const { User } = require("../models");

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

router.post("/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || !EMAIL.test(email)) {
    return res.status(400).json({ error: "Enter a valid email address" });
  }
  if (typeof password !== "string" || password.length < 12) {
    return res.status(400).json({ error: "Use at least 12 characters" });
  }
  if (await User.findOne({ where: { email: email.toLowerCase() } })) {
    return res.status(409).json({ error: "That email is already registered" });
  }
  const user = await User.create({ email: email.toLowerCase(), password });
  res.status(201).json(user);
});

// TODO 3: POST /login
//  - find the user by email using User.scope("withPassword")
//  - compare the password with bcrypt.compare
//  - wrong email OR wrong password: 401 { error: "Invalid email or password" }  (the same for both)
//  - success: 200 with the user (no hash)

module.exports = router;
