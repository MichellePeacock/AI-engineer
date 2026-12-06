# Review checklist

## Does it work?

- [ ] Does it do what the linked issue asks, and nothing surprising?
- [ ] Are there tests for the new behaviour, including the error cases?
- [ ] Will it break anything else (routes, the contract, other features)?

## Input

- [ ] Validated on the server, not just the browser?
- [ ] Queries parameterised? Column names and sort orders from an allow-list?
- [ ] No `eval`, no building queries or commands from strings?

## Access

- [ ] Logged-in check on every route or resolver that needs one?
- [ ] Ownership check: can a user reach someone else's data by changing an id?
- [ ] Identity taken from the token, never from the request body?

## Output

- [ ] User and API data rendered with `textContent` (or React's default escaping)?
- [ ] Errors safe: no stack traces or internal details sent to the client?

## Secrets

- [ ] Nothing secret in the code, the diff, `.env.example`, logs or history?

## Readability

- [ ] Clear names, small functions, comments where the reason isn't obvious?
