# Exercise 2: Test-drive a password checker

20 minutes · individual or pairs

## User story

As a developer building a sign-up form, I want weak passwords rejected with clear reasons, so users choose passwords that are hard to guess.

## Brief

check_password returns a list of problems, empty if the password is fine. Some tests are written for you: make them pass. Then write tests for the remaining rules first, watch them fail, and make them pass.

The rules are in the README.

## Acceptance criteria

- All the given tests pass
- Tests for the remaining rules were written before the code
- At least one parametrized test
- A test that a non-string raises TypeError, using pytest.raises
- pytest -v shows every test passing

## Suggested steps

1. Activate your venv and pip install -r requirements.txt
2. Run pytest and watch the given tests fail
3. Make them pass with the simplest code
4. Write one new test, see red, make it green; repeat
5. Refactor, then commit

## The rules

`check_password(password)` returns a list of problems. An empty list means the password is acceptable.

| Rule | Problem message |
| --- | --- |
| At least 12 characters | `Use at least 12 characters` |
| No more than 128 characters | `Use no more than 128 characters` |
| Not in common_passwords.txt (ignoring case) | `This password is too common` |
| Doesn't contain the username (ignoring case), if one is given | `Don't include your username` |
| Not a single repeated character | `Don't repeat one character` |
| A non-string password | raises `TypeError` |

These follow current UK and US guidance (NCSC and NIST SP 800-63B): length and blocking common passwords matter more than forcing symbols.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pytest -v
```
