# Exercise 1: Country lookup

20 minutes · individual or pairs

## User story

As a user, I want to type a country's name and see its key facts, so I can look things up quickly from the terminal.

## Brief

Get a free REST Countries API key and keep it in .env. Install requests and python-dotenv into a venv and pin them in requirements.txt. Then complete countries.py: get_country(name) fetches a country from the REST Countries API, and main() prompts the user and prints the name, capital and population.

Handle not-found, timeouts, empty input and a missing or wrong key.

## Acceptance criteria

- requirements.txt pins requests and python-dotenv, and .venv and .env are in .gitignore
- The key comes from .env, never the code, and is sent in an Authorization header
- get_country uses requests.get with timeout=10
- get_country returns a dict with name, capital and population, or raises LookupError if not found
- Network errors and timeouts give a friendly message, not a traceback
- Population prints with thousands separators: 41,798,407

## Suggested steps

1. Sign up for a free API key, then copy .env.example to .env and paste the key in
2. Create and activate a venv, pip install requests python-dotenv, and write requirements.txt
3. Complete get_country
4. Complete main and test with Canada, Narnia and an empty input
5. Check git status doesn't list .env, then commit

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install requests python-dotenv
pip freeze > requirements.txt
cp .env.example .env           # then paste your key into .env
python countries.py
```

## Your API key

Sign up at https://restcountries.com/sign-up. The free plan gives you 1,000 requests a month, which is plenty for this session. Copy the key into `.env`:

```
RESTCOUNTRIES_API_KEY=your-key-here
```

`load_dotenv()` at the top of countries.py copies it into `os.environ`, so `os.getenv("RESTCOUNTRIES_API_KEY")` can read it. The key goes in a header on every request:

```
Authorization: Bearer your-key-here
```

A 401 response means the key is missing or wrong. Treat the key like a password: it lives in `.env`, which is in `.gitignore`, and never in your code.

## The API

Docs: https://restcountries.com/docs/countries. The endpoint is `https://api.restcountries.com/countries/v5/names.common/{name}`. It answers with JSON like this (cut down):

```json
{"data": {"objects": [
  {"names": {"common": "Canada"},
   "capitals": [{"name": "Ottawa"}],
   "population": 41798407}
]}}
```

An empty `objects` list means no country has that name.
