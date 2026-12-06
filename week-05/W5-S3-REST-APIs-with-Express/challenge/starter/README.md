# Notes app starter

Start from your `2_NotesCRUD` code. Suggested structure:

```
public/
  index.html
  style.css
  app.js        front end: fetch + textContent
app.js          the Express app (exported for tests)
server.js       app.listen(process.env.PORT ?? 3001)
store.js
validateNote.js
tests/
  notes.test.js
  validateNote.test.js
.gitignore
package.json
README.md
```

## Deploying to Render

1. Push your repo to GitHub.
2. On render.com, create a new Web Service from the repo.
3. Build command: `npm install`. Start command: `npm start`.
4. Render sets `PORT` for you: your server must use `process.env.PORT`.
5. Put the live link in your README.

Render's free tier resets the file system on every deploy and restart, so notes stored in a JSON file won't last. That's expected this week. Next week, you'll move them into a database.
