# Tasks API contract

All bodies are JSON. Errors are `{ "error": "message" }`.

| Operation | Request | Success | Errors |
| --- | --- | --- | --- |
| List tasks | `GET /api/tasks` | 200, `[{ id, title, done }]` in creation order | |
| Create a task | `POST /api/tasks` with `{ title }` | 201, the new task with `done: false`; the title is trimmed | 400 `Title is required` if blank; 400 `Title must be 100 characters or fewer` |
| Update a task | `PATCH /api/tasks/:id` with `{ done }` | 200, the updated task | 404 `Task not found` |
| Delete a task | `DELETE /api/tasks/:id` | 204, no body | 404 `Task not found` |
