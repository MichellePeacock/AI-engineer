# Exercise 3: Search history

20 minutes · individual or pairs

## User story

As a user, I want my searches listed below the search box, so I can see what I've already looked for.

## Brief

Handle the search form's submit event. Validate the term, add it to a searches array, and re-render the list. Show an error if the box is empty.

Then use event delegation so clicking a search in the list removes it.

## Acceptance criteria

- Submitting with the button or Enter adds the search without reloading the page
- Empty or whitespace-only searches show an error and are not added
- The list is rendered from an array with textContent
- Clicking a search removes it, using one listener on the list
- Typing <b>hi</b> shows the tags as text

## Suggested steps

1. Open 3_SearchHistory and read the TODOs
2. Add a submit listener and call preventDefault
3. Validate, push to the array and call render
4. Add the delegated click listener to remove items
5. Test the edge cases, then commit

## Edge cases to test

| Input | Expected |
| --- | --- |
| (empty) | Error message, nothing added |
| `   ` (spaces only) | Error message, nothing added |
| `<b>hi</b>` | Shows the tags as text |
| Press Enter instead of clicking | Search added, no page reload |
