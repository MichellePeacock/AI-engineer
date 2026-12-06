# Exercise 2: Render your projects

20 minutes · individual or pairs

## User story

As a visitor to a portfolio, I want to see each project as a card, so I can quickly find work that interests me.

## Brief

Write a render function that turns the projects array into cards on the page, using createElement and textContent.

One project title in the starter data hides an XSS payload. Render it safely, then try an innerHTML version to see what would have happened, and explain it in a comment.

Then swap in the projects.js file from your Week 2 challenge.

## Acceptance criteria

- Each project appears as a card with its title, year, tags and a link
- Cards are built with createElement and textContent only
- The XSS title appears as plain text, with no alert
- A comment explains what happened with innerHTML and why
- Your own Week 2 projects render on the page

## Suggested steps

1. Open 2_RenderProjects with Live Server
2. Write renderProjects to build one card per project
3. Check the payload shows as text
4. Try the innerHTML version once, then delete it
5. Swap in your own projects.js, then commit

## Files

- `js/projects.js`: sample data, including one dangerous title
- `js/app.js`: write `renderProjects` here

## The innerHTML experiment

After your safe version works, temporarily replace one `textContent` with `innerHTML` and reload. Note what happens, put `textContent` back, and explain it in a comment.
