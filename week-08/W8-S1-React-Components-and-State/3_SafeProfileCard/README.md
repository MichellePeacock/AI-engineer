# Exercise 3: Safe profile card

20 minutes · individual or pairs

## User story

As a community member, I want to view other people's profiles without their content attacking my browser.

## Brief

Run the starter and watch the hostile profiles attack: an image that runs code on load, a bold tag that runs code on click, and two dangerous links.

Write safeUrl and cleanBio, and use them in ProfileCard so formatting still works but nothing hostile survives. Make the tests pass.

## Acceptance criteria

- You saw at least one attack run in the browser, and noted which
- safeUrl allows only absolute http and https URLs, whatever the case or spacing
- cleanBio keeps b, strong, i and em with no attributes, and removes everything else
- Unsafe websites show "No website" instead of a link
- Safe links open in a new tab with rel="noopener noreferrer"

## Suggested steps

1. npm install and npm run dev: watch the attacks
2. Write safeUrl, then run its tests
3. Write cleanBio with DOMPurify
4. Use both in ProfileCard
5. Run the tests, then commit

## See the attack first

```bash
npm install
npm run dev
```

Open the page. Mallory's bio runs JavaScript as soon as it loads, through an `<img onerror>`. Trent's bold name runs code when clicked. Try both website links too.

React 19 blocks `javascript:` links for you, which is why Mallory's link fails with an error instead of running. Older versions of React only warn about it, and nothing blocks the `data:` link or anything inside `dangerouslySetInnerHTML`. Your code has to check.

Then fix it and run `npm test`.
