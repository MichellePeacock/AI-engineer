# Exercise 2: Test-drive validateNote

20 minutes · individual or pairs

## User story

As the developer of a notes API, I want every note checked before it's saved, so bad data never reaches my storage.

## Brief

validateNote takes a note and returns { valid, errors }. Some tests for the title are written for you. Make them pass, then write the body tests yourself, test first, and make those pass too.

The rules are in the README.

## Acceptance criteria

- All the given title tests pass
- At least five body tests you wrote before the code
- A test.each table for the boundary cases
- A test with a script tag in the title that checks it's kept as plain text, not rejected or changed
- Coverage of validateNote.js at 100%

## Suggested steps

1. Run npm test and watch the given tests fail
2. Write just enough code to pass them
3. Write one failing body test, then make it pass; repeat
4. Refactor, keeping everything green
5. Run coverage, then commit

## The rules

A note is an object with a `title` and an optional `body`.

| Field | Rule | Error message |
| --- | --- | --- |
| note | must be an object | `Note must be an object` |
| title | required string | `Title is required` |
| title | 1 to 100 characters after trimming | `Title must be 100 characters or fewer` |
| body | optional; if present, must be a string | `Body must be text` |
| body | 5000 characters or fewer | `Body must be 5000 characters or fewer` |

`validateNote` returns `{ valid: true, errors: [] }` or `{ valid: false, errors: [...] }`, and never throws.

Validation checks data; it doesn't change it. A title containing `<script>` is valid text. Making it safe is the job of whatever displays it.
