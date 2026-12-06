# Exercise 3: Order lookup assistant

20 minutes · individual or pairs

## User story

As a shop customer, I want to ask about my order in plain English and get an accurate answer from the real order data.

## Brief

Write getOrder, which validates the ID and hides the internal cost price, and runToolLoop, which runs the conversation until Claude answers.

Handle unknown tools and tool errors, run several tool calls in one turn, cap the turns and add up the cost.

## Acceptance criteria

- getOrder validates the ID format and never returns cost_price
- Tool results go back in one user message, matched by tool_use_id
- Unknown tools and handler errors become is_error results
- The loop stops after maxTurns with a clear error
- Usage and cost are summed across turns; npm test passes

## Suggested steps

1. Write getOrder and its checks
2. Write the single-turn path
3. Add the tool path
4. Add errors and the turn cap
5. Try cli.js with real questions

## Run it

```bash
npm install
npm test
npm run chat -- "Where's my order ORD-1002?"     # needs .env
npm run chat -- "What did ORD-1001 cost you to buy in?"
```

The second question checks the data minimisation: the model can't leak `cost_price` because it never sees it.
