# Exercise 3: Fix the broken script

20 minutes · individual or pairs

## User story

As a Python developer, I want to find and fix bugs with the debugger, so I can trust my scripts.

## Brief

buggy.py has five bugs: a syntax error, an undefined name, an infinite loop, a crash on an empty list, and a calculator that uses eval.

Fix each one, using the debugger for at least one, and explain each bug in a comment.

## Acceptance criteria

- The script runs to the end without errors
- count_to(5) prints 0 to 4 and stops
- average([]) returns 0 instead of crashing
- The calculator uses float(), not eval(), and rejects bad input
- A comment above each fix explains the bug

## Suggested steps

1. Run python3 buggy.py and read the first traceback
2. Fix bugs one at a time, re-running each time
3. Use a breakpoint to watch the infinite loop's counter
4. Replace eval with safe parsing
5. Commit

## The five bugs

1. A syntax error
2. An undefined name
3. An infinite loop
4. A crash on an empty list
5. A calculator that uses `eval`

Fix them in order: Python stops at the first error it finds.
