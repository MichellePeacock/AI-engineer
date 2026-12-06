import { ApiError } from "./ApiError.js";

const API_URL = import.meta.env.VITE_API_URL ?? "";

async function call(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (res.status === 204) return null;
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, body.error ?? `Request failed (${res.status})`);
  return body;
}

// The real client: same functions, same results and same errors as the mock
export const httpApi = {
  listTasks: () => call("/api/tasks"),
  createTask: (title) => call("/api/tasks", { method: "POST", body: JSON.stringify({ title }) }),
  updateTask: (id, changes) => call(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(changes) }),
  deleteTask: (id) => call(`/api/tasks/${id}`, { method: "DELETE" }),
};
