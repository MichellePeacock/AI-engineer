# Exercise 3: Test the country lookup

20 minutes · individual or pairs

## User story

As a developer, I want tests for my API code that run without the network, so they're fast and always give the same answer.

## Brief

Write pytest tests for get_country, using monkeypatch to replace requests.get. One example test is written for you.

Cover success, not found (no matches), a timeout, and an empty name. The tests use a pretend key, so you don't need your real one.

## Acceptance criteria

- requests.get is replaced in every test, so no test touches the network
- Four tests: success, not found, timeout and empty name
- The timeout test makes the fake raise requests.Timeout
- One test checks that timeout=10 and the Authorization header were passed to requests.get
- All tests pass with Wi-Fi turned off

## Suggested steps

1. Copy your countries.py from Exercise 1 into 3_TestTheLookup
2. Run the example test
3. Write the not-found and empty name tests
4. Write the timeout test
5. Turn off Wi-Fi, run pytest, then commit

## Setup

```bash
source ../1_CountryLookup/.venv/bin/activate   # or make a new venv
pip install -r requirements.txt
pytest -v
```

Use your own `countries.py` from Exercise 1, or the reference one in this folder. You don't need to copy `.env`: the `fake_key` fixture in the test file gives every test a pretend key with `monkeypatch.setenv`.
