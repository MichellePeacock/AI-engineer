# Exercise 1: Node and the debugger

20 minutes · individual or pairs

## User story

As a developer, I want to run and debug JavaScript on my own machine, so I can build tools that don't need a browser.

## Brief

Run the starter program, which prints Fibonacci numbers. Change it so the count comes from a command-line argument, with a sensible default and a clear error for bad input.

Then step through it in the VS Code debugger and describe what the call stack shows.

## Acceptance criteria

- node index.js 10 prints the first 10 Fibonacci numbers
- With no argument it uses a default of 10
- A non-number or negative argument prints an error and exits with code 1
- You set a breakpoint and stepped into the recursive function
- A comment explains what you saw in the call stack

## Suggested steps

1. Run node index.js and read the output
2. Read the count from process.argv[2]
3. Validate it and exit with process.exit(1) when it's bad
4. Debug it in a JavaScript Debug Terminal
5. Write your call-stack comment, then commit

## Run it

```bash
node index.js 10
node index.js banana   # should print an error
echo $?                # exit code on Mac or Git Bash; $LASTEXITCODE in PowerShell
```

## Debug it

In VS Code: Terminal, then New Terminal, then the dropdown next to + and choose **JavaScript Debug Terminal**. Set a breakpoint inside `fibonacci`, then run `node index.js 5` in that terminal.
