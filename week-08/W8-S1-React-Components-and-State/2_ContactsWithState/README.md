# Exercise 2: Contacts with state

20 minutes · individual or pairs

## User story

As a user, I want to add, find, sort and remove contacts, with clear messages when I make a mistake.

## Brief

Make the contact form controlled and validated, then add the add, delete, search and sort features to App, following the TODOs.

Every change must create a new array. One test checks that the original data is never changed.

## Acceptance criteria

- Controlled name and email inputs, trimmed on submit
- "Name is required" and "Enter a valid email" shown, and nothing added, when invalid
- The form clears after a valid contact is added
- Delete buttons with unique accessible names remove the right contact
- Search filters by name as you type, ignoring case; Sort A to Z sorts without mutating

## Suggested steps

1. Read the tests first: they are the specification
2. Controlled inputs and validation in ContactForm
3. addContact and deleteContact in App
4. Search, then sort
5. Run the tests, then commit

## Run it

```bash
npm install
npm test
npm run dev
```

The tests use Testing Library's `userEvent` to type and click like a real user, then check what's on the screen. They find things by label and role, which is also how screen readers find them.
