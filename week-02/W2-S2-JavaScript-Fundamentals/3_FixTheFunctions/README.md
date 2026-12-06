# Exercise 3: Fix the broken functions

20 minutes · individual or pairs

## User story

As a developer, I want to diagnose and fix bugs in functions so I can trust code, including code an AI wrote for me.

## Brief

The starter file has three functions that each return the wrong result. Find out why each one fails, fix it, and explain the cause in a comment.

Use console.log or a breakpoint, not guesswork.

## Acceptance criteria

- multiply(5, 4) returns 20
- addInputs("2", "3") returns 5, not "23"
- getGreeting("Sam") returns "Hello, Sam" instead of undefined
- A comment above each fix explains the cause
- At least one bug found with a breakpoint

## Suggested steps

1. Open 3_FixTheFunctions and run the page
2. Read each console result and compare it with the expected value
3. Set a breakpoint in one function and step through it
4. Fix each bug and explain it in a comment
5. Commit

## Expected results

| Call | Should return |
| --- | --- |
| `multiply(5, 4)` | `20` |
| `addInputs("2", "3")` | `5` |
| `getGreeting("Sam")` | `"Hello, Sam"` |

Bug 1 throws an error that stops the rest of the file, so fix it first. That's the lesson from Tuition 1: an error stops everything after it.
