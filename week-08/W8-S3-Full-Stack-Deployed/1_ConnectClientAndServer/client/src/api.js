// "" in development (same origin, through the proxy); the API's URL in production
export const API_URL = import.meta.env.VITE_API_URL ?? "";

export async function getNotes() {
  const res = await fetch(`${API_URL}/api/notes`);
  if (!res.ok) throw new Error(`Couldn't load notes (${res.status})`);
  return res.json();
}

// TODO 4: addNote(title) POSTs { title } as JSON to /api/notes and returns the new note.
//   If the response isn't ok, read { error } from the body and throw new Error(error).
export async function addNote(title) {
  throw new Error("Not implemented");
}
