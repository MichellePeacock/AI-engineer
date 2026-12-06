# Exercise 2: Phishing or not?

20 minutes · individual or pairs

## User story

As a member of staff, I want to recognise phishing quickly, and as a developer, I want to automate the checks a human can miss.

## Brief

Read six emails and record your verdicts first. Then write the checks: authentication results, lookalike domains, Reply-To mismatches and urgent language.

Compare the checker with your verdicts: which email fools it, and what would catch it?

## Acceptance criteria

- VERDICTS.md completed before the checker was run
- parseAuthResults and editDistance pass their tests
- Lookalikes caught: character swaps, rn for m, and hyphen tricks
- checkEmail flags each sample correctly
- A note on what automation can't catch

## Suggested steps

1. Read and judge the emails
2. Write parseAuthResults and editDistance
3. Write lookalike
4. Write checkEmail
5. Compare and reflect

## Do it in this order

1. Read every email in `emails/` and fill in `VERDICTS.md` yourself.
2. Then write the checks, and run `npm test` and `npm run check`.
3. Compare the checker with your verdicts. Which email does it miss, and what would catch it?

These are training samples. Never click links or open attachments in real suspicious emails: report them using your organisation's process.
