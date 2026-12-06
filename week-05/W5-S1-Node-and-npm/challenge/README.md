# Session challenge: A command-line calculator

25 minutes to start  ·  individual  ·  finish before Session 2

Build the course's modular calculator as a real command-line tool. The maths lives in its own module, a CLI reads the operation and numbers from the arguments, and every calculation is logged to a history file. Session 2 adds the tests.

## What you need to deliver

- math.js exports add, subtract, multiply and divide
- npm run calc -- add 2 3 prints 5
- Invalid input and division by zero give clear errors and exit code 1
- Each calculation is appended to history.log with fs/promises appendFile

## Stretch goal

Add a history command that prints the last ten calculations, and a --help flag.

## This challenge brings together

1. Node: arguments, exit codes and the debugger
2. Modules and fs/promises
3. npm scripts

## Submission

Share the link to your GitHub repository with your trainer.
