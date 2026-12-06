const express = require("express");
const { budgetGuard } = require("./budget");

function requireUser(req, res, next) {
  req.userId = req.get("x-user-id");
  if (!req.userId) return res.status(401).json({ error: "Log in first" });
  next();
}

function createApp({ client, model, store, dailyLimitUsd = 0.5, now }) {
  const app = express();
  app.use(express.json({ limit: "10kb" }));

  app.post("/api/ai/ask", requireUser, budgetGuard({ store, dailyLimitUsd, now }), async (req, res, next) => {
    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    if (!question || question.length > 2000) return res.status(400).json({ error: "question must be 1 to 2000 characters" });
    try {
      const reply = await client.messages.create({ model, max_tokens: 300, messages: [{ role: "user", content: question }] });
      // TODO 2: record the usage with req.recordAiUsage, so it counts against the user's budget
      res.json({ answer: reply.content.filter((b) => b.type === "text").map((b) => b.text).join("") });
    } catch (err) {
      next(err);
    }
  });

  app.use((err, req, res, next) => res.status(500).json({ error: "Something went wrong" }));
  return app;
}

module.exports = { createApp };
