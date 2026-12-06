// Your API contract as data. One entry per example request and the response it must get.
// shape lists the fields the response must have and their types: string, number, boolean, array or object.
// For array responses, use itemShape for each item.
module.exports = [
  { name: "health check", method: "get", path: "/api/health", status: 200, shape: { ok: "boolean" } },
  { name: "create an item", method: "post", path: "/api/items", body: { name: "Milk" }, status: 201, shape: { id: "number", name: "string", done: "boolean" } },
  { name: "create needs a name", method: "post", path: "/api/items", body: {}, status: 400, shape: { error: "string" } },
  { name: "list items", method: "get", path: "/api/items", status: 200, itemShape: { id: "number", name: "string" } },
  { name: "unknown route", method: "get", path: "/api/nope", status: 404, shape: { error: "string" } },
];
