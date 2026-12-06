# Exercise 3: Cost guard

20 minutes · individual or pairs

## User story

As the team paying the bill, we want each user limited to a daily AI budget, so one user or one bug can't run up our costs.

## Brief

Write budgetGuard: block users who've reached today's budget before any model call, and give handlers a way to record the cost of each reply.

Then add it to your project's AI routes, with a limit that keeps your monthly estimate true.

## Acceptance criteria

- Spend is recorded per user per day, from usage and price
- Users at their limit get a 429, and the model isn't called
- Budgets are per user
- Budgets reset the next day
- npm test passes; your project uses it

## Suggested steps

1. Read the app and tests
2. Write budgetGuard
3. Record usage in the route
4. Run the tests
5. Add it to your project

## Run it

```bash
npm install
npm test
```

Then add the guard to your project's AI routes, with a limit that keeps your monthly cost estimate true. Store spend in a database table, not in memory.
