# Pre-ship checklist

Tick each item, or add a note saying why it doesn't apply.

## It works

- [ ] Every acceptance criterion in PLAN.md passes
- [ ] Empty input, nonsense input and very long input are all handled
- [ ] Loading, success, empty and error states all appear when they should
- [ ] Double-clicking the button doesn't send two requests
- [ ] No errors in the console

## It works for everyone

- [ ] Every input has a `<label>`
- [ ] Every image has meaningful `alt` text
- [ ] The whole app works with the keyboard alone
- [ ] Status messages are in an `aria-live="polite"` element
- [ ] Text contrast passes the DevTools check
- [ ] It works at 375px wide and on a real phone

## It's safe

- [ ] No `innerHTML` with user input or API data (search your code for it)
- [ ] No keys, tokens or secrets anywhere in the repo or its history
- [ ] All API calls use `https://`

## It's shipped

- [ ] Live on GitHub Pages
- [ ] README has the live link, the API used, and how to use the app
- [ ] Commit history tells the story of the build
