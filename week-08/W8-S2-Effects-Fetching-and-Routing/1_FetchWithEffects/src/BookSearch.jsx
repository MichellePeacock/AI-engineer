import { useState } from "react";
import { useBookSearch } from "./useBookSearch.js";

export default function BookSearch() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const { status, books } = useBookSearch(query);

  function handleSubmit(event) {
    event.preventDefault();
    setQuery(text);
  }

  return (
    <section>
      <form onSubmit={handleSubmit} role="search">
        <label htmlFor="q">Search books</label>
        <input id="q" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Search</button>
      </form>

      {/* TODO 3: render exactly one of these, depending on status:
            idle:    <p>Search for a book to begin.</p>
            loading: <p>Loading...</p>
            error:   <p role="alert">Something went wrong. Please try again.</p>
            success with no books: <p>No books found.</p>
            success with books: the list below */}
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <strong>{book.title}</strong> by {book.author}
            {book.year && ` (${book.year})`}
          </li>
        ))}
      </ul>
    </section>
  );
}
