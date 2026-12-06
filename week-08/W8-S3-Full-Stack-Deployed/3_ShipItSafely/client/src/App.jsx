import { useEffect, useState } from "react";

// TODO 3: this calls the paid API straight from the browser, with the secret key.
//   Anything in import.meta.env.VITE_* is pasted into the built JavaScript,
//   so every visitor can read the key. Replace the fetch with a call to your own
//   server, `${import.meta.env.VITE_API_URL ?? ""}/api/quote`, with no key at all.
//   Then remove VITE_QUOTES_API_URL and VITE_QUOTES_API_KEY from .env.
const QUOTES_URL = import.meta.env.VITE_QUOTES_API_URL;
const QUOTES_KEY = import.meta.env.VITE_QUOTES_API_KEY;

export default function App() {
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    fetch(`${QUOTES_URL}/v1/random`, { headers: { "x-api-key": QUOTES_KEY } })
      .then((res) => {
        if (!res.ok) throw new Error("No quote today");
        return res.json();
      })
      .then((data) => { if (!ignore) setQuote(data); })
      .catch((err) => { if (!ignore) setError(err.message); });
    return () => { ignore = true; };
  }, []);

  return (
    <main>
      <h1>Quote of the day</h1>
      {error && <p role="alert">{error}</p>}
      {quote && (
        <blockquote>
          <p>{quote.text}</p>
          <footer>{quote.author}</footer>
        </blockquote>
      )}
    </main>
  );
}
