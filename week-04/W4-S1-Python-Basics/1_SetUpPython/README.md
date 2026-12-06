# Exercise 1: Set up and say hello

20 minutes · individual or pairs

## User story

As a new Python developer, I want a working, isolated Python setup, so my projects don't interfere with each other.

## Brief

Create a virtual environment, activate it, and select it as the interpreter in VS Code.

Then complete hello.py: ask for the user's name, greet them with an f-string, and print where Python is running from, to prove the venv is active.

## Acceptance criteria

- A .venv folder exists, and .gitignore excludes it
- The prompt shows (.venv) when activated
- VS Code's status bar shows the .venv interpreter
- hello.py greets the user by name with an f-string
- hello.py prints sys.prefix, and it points inside .venv

## Suggested steps

1. Run python3 -m venv .venv in 1_SetUpPython
2. Activate it and check which python
3. Select the interpreter in VS Code (Python: Select Interpreter)
4. Complete the TODOs in hello.py
5. Add .gitignore and commit

## Commands

```bash
# Mac and Linux
python3 -m venv .venv
source .venv/bin/activate

# Windows (PowerShell)
py -m venv .venv
.venv\Scripts\Activate.ps1

# then, on either
python hello.py
deactivate
```

If PowerShell blocks the activate script, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use Command Prompt with `.venv\Scripts\activate.bat`.
