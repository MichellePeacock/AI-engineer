# Pull request #27: Add recipe search and delete

**Author:** jordan-dev  **Closes:** #19, #21

## Description

Adds a search endpoint so users can find recipes by title and sort the results, and a delete endpoint so authors can remove recipes. Also shows search results on the home page. Tested manually in Postman, works great.

## Changes

```diff
diff --git a/.env.example b/.env.example
+DATABASE_URL=postgres://recipes_admin:Sup3rS3cret!@db.prod-recipes.internal:5432/recipes
+JWT_SECRET=change-me

diff --git a/routes/recipes.js b/routes/recipes.js
@@ -40,6 +40,32 @@ router.get("/:id", async (req, res) => {
+// GET /api/recipes/search?q=pasta&sort=title
+router.get("/search", async (req, res) => {
+  const { q, sort } = req.query;
+  const result = await pool.query(
+    `SELECT id, title, author_id FROM recipes
+     WHERE published = true AND title ILIKE $1
+     ORDER BY ${sort || "title"}`,
+    [`%${q}%`]
+  );
+  res.json(result.rows);
+});
+
+// DELETE /api/recipes/:id
+router.delete("/:id", requireAuth, async (req, res) => {
+  const result = await pool.query("DELETE FROM recipes WHERE id = $1", [req.params.id]);
+  if (result.rowCount === 0) {
+    return res.status(404).json({ error: "Recipe not found" });
+  }
+  res.status(204).end();
+});

diff --git a/public/app.js b/public/app.js
@@ -12,6 +12,18 @@ async function loadRecipes() {
+async function search(term) {
+  const res = await fetch(`/api/recipes/search?q=${term}`);
+  const recipes = await res.json();
+  const list = document.querySelector("#results");
+  list.innerHTML = recipes
+    .map((r) => `<li><a href="/recipes/${r.id}">${r.title}</a></li>`)
+    .join("");
+}
+
+document.querySelector("#search").addEventListener("input", (e) => {
+  search(e.target.value);
+});
```

## Files changed

- `.env.example`
- `routes/recipes.js`
- `public/app.js`

(No test files changed.)
