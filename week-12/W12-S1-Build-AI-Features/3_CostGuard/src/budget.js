const { costOf } = require("./pricing");

// Spend per user per day, in memory. Use a database table in production, or it resets on every deploy.
function createBudgetStore() {
  const spend = new Map();
  const key = (userId, day) => `${userId}:${day}`;
  return {
    add: (userId, day, usd) => spend.set(key(userId, day), (spend.get(key(userId, day)) ?? 0) + usd),
    spent: (userId, day) => spend.get(key(userId, day)) ?? 0,
  };
}

const today = (now) => now().toISOString().slice(0, 10);

// TODO 1: budgetGuard({ store, dailyLimitUsd, now = () => new Date() }) returns Express middleware that:
//   - expects req.userId to be set already (by your auth middleware)
//   - if the user has already spent dailyLimitUsd or more today, responds
//       429 { error: "Daily AI budget reached. Try again tomorrow." }   and stops
//   - otherwise adds req.recordAiUsage = (usage, model) => { ...adds costOf(usage, model) to today's spend... }
//     and calls next()
function budgetGuard({ store, dailyLimitUsd, now = () => new Date() }) {
  return (req, res, next) => next();
}

module.exports = { createBudgetStore, budgetGuard, today };
