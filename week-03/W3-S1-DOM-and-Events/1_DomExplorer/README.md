# Exercise 1: DOM explorer

20 minutes · individual or pairs

## User story

As a developer, I want to select and change elements with JavaScript so that I can update a page without reloading it.

## Brief

The starter page is a small dashboard. Work through the tasks in js/app.js: select elements, change their text and classes, and answer the questions in the comments.

Keep the Elements panel open, and watch the tree change as your code runs.

## Acceptance criteria

- Every list item in the sidebar is highlighted using classList, not style
- The first widget's heading reads Reports instead of Statistics
- The third widget's paragraph reads Optimise performance metrics here
- The Help link's href is set to help.html with setAttribute
- All four questions in the comments are answered

## Suggested steps

1. Open 1_DomExplorer with Live Server and open the Elements panel
2. Select the elements each task needs with querySelector or querySelectorAll
3. Change the text, classes and attribute
4. Answer the questions in the comments
5. Commit

## Files

- `index.html`: the dashboard (don't change it)
- `css/style.css`: includes the `.highlight` class you'll need
- `js/app.js`: the tasks and questions
