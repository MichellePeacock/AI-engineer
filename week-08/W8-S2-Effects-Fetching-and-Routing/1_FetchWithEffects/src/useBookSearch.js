import { useEffect, useState } from "react";

export const SEARCH_URL = "https://openlibrary.org/search.json";

// Turns one Open Library result into the shape our components use
export function toBook(doc) {
  return {
    id: doc.key,
    title: doc.title,
    author: doc.author_name?.[0] ?? "Unknown author",
    year: doc.first_publish_year ?? null,
  };
}

// Returns { status, books, error }. status is "idle", "loading", "success" or "error".
export function useBookSearch(query) {
  const [state, setState] = useState({ status: "idle", books: [], error: null });

  // TODO 1: a useEffect that runs whenever query changes.
  //   - If query is empty (after trimming), set status "idle" and stop.
  //   - Otherwise set status "loading", then fetch
  //       `${SEARCH_URL}?q=${encodeURIComponent(query)}&limit=10`
  //     If res.ok is false, throw an error. On success, set status "success"
  //     and books: data.docs.map(toBook). On any error, set status "error".
  // TODO 2: create an AbortController, pass { signal: controller.signal } to fetch,
  //   and return a cleanup function that calls controller.abort().
  //   Before every setState after the fetch, check controller.signal.aborted
  //   and do nothing if it's true. That stops an old, slow search from
  //   overwriting the results of a newer one.

  return state;
}
