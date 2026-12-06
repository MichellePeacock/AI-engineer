# Exercise 3: Redact before you send

20 minutes · individual or pairs

## User story

As a developer, I want personal data and secrets removed from text before it reaches an AI provider, so a support bot can't leak what it shouldn't.

## Brief

Write the Luhn check and a redact function that replaces API keys, emails, valid card numbers, National Insurance numbers and UK phone numbers with labels, counting each.

Order numbers and ordinary numbers must be left alone.

## Acceptance criteria

- luhn validates real test card numbers and rejects others
- Keys, emails, cards, NI and phone numbers replaced with the right labels
- Numbers that fail Luhn are left alone
- found counts every replacement
- npm test passes

## Suggested steps

1. Write and test luhn
2. Add the patterns one at a time
3. Run the tests after each
4. Try it on a real support email
5. Commit

## Run it

```bash
npm install
npm test
```

Regular expressions are fiddly: build one pattern at a time and run the tests after each. regex101.com (choose the JavaScript flavour) shows what a pattern matches.

Redaction lowers the risk; it doesn't remove it. Names, addresses and anything unusual will slip through. The safest data to send a provider is data you never put in the prompt.
