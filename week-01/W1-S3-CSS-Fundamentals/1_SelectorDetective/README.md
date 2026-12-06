# Exercise 1: Selector detective

20 minutes · individual or pairs

## User story

As a developer, I want to read any stylesheet and know what each rule targets so I can change it with confidence.

## Brief

Open the starter page in 1_SelectorDetective. Above every rule in style.css, add a comment naming the selector type and what it targets.

Then answer the three 'who wins?' puzzles in the README, and check your answers in DevTools.

## Acceptance criteria

- Every rule has a comment naming its selector type
- Each comment says which elements the rule targets
- The page still looks the same after your comments
- All three puzzles answered, with the DevTools result noted

## Suggested steps

1. Open the folder in VS Code and preview with Live Server
2. Work through style.css rule by rule
3. Add a /* comment */ above each rule
4. Predict each puzzle, then inspect the element in DevTools
5. Commit your annotated stylesheet

## Files

- `index.html`: the page (don't change it)
- `css/style.css`: annotate every rule here

## Who wins? Three puzzles

Predict the answer first, then inspect the element in DevTools and look at the Styles panel.

1. What colour is the intro paragraph's text? (`p` sets blue, `.intro` sets green)
2. What colour is the "About me" heading? (`#about h2` sets red, `.section-title` sets purple)
3. What background colour do the project cards get? (`.card` is set twice)

Write your prediction, the real answer and the reason under each puzzle.

1. I predict the answer will be green as a class beats an element.
2. I predict the answer will be red, as id beats a class.
3. I predict the background colour will be #FFD18A as the last rule wins where specificity ties.
