# Exercise 1: Student cards

20 minutes · individual or pairs

## User story

As a course leader, I want to see every student as a card with their details, so I can spot mature students at a glance.

## Brief

Complete the Student component so it shows a student's name, age and course from its props, with a badge for students over 21.

Then render one card per student in App, with a count heading and a key on every list item. Make the tests pass.

## Acceptance criteria

- Student destructures name, age and course from its props
- The name is an h3, followed by the age and course
- A Mature student badge appears only when age is over 21
- App shows a heading such as "5 students" and one list item per student
- Every list item has a key, with no warnings in the console

## Suggested steps

1. npm install, then npm run dev and npm test
2. Build the Student component and test it on its own
3. Add the heading and the map in App
4. Check the console for key warnings
5. Commit

## Run it

```bash
npm install
npm run dev     # open the URL it prints
npm test        # in a second terminal
```

`npm test` runs Vitest once. Use `npx vitest` to keep it running and re-test on every save.

## How this folder was made

```bash
npm create vite@latest student-cards -- --template react
```

Then Vitest and Testing Library were added, with the `test` section in `vite.config.js`. You'll do this yourself for the challenge.
