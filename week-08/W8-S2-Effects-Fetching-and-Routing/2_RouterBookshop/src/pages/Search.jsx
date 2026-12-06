import { books } from "../data/books.js";

export default function Search() {
  // TODO 3: read q from the query string with useSearchParams(): /search?q=the
  //   - no q, or only spaces: <h1>Search</h1> and <p>Type something to search.</p>
  //   - otherwise: <h1>Results for "{q}"</h1> and a list of books whose title
  //     includes q, ignoring case
  // TODO 4: a form with an input labelled "Search titles" and a "Go" button.
  //   On submit, call setSearchParams({ q: value }), so the URL changes and can be shared.
  return <h1>Search</h1>;
}
