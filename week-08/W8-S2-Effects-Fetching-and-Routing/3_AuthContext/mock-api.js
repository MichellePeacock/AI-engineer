// A tiny stand-in for your group's API. Run it with: npm run api
import express from "express";

const app = express();
app.use(express.json());

const USERS = [{ id: 1, name: "Alice", email: "alice@example.com", password: "password123" }];

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body ?? {};
  const user = USERS.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Email or password is incorrect" });
  res.json({ token: `demo-token-${user.id}`, user: { id: user.id, name: user.name, email: user.email } });
});

app.listen(3001, () => console.log("Mock API on http://localhost:3001"));
