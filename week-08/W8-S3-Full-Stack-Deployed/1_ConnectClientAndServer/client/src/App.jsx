import { useEffect, useState } from "react";
import { getNotes, addNote } from "./api.js";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getNotes()
      .then((data) => { if (!ignore) setNotes(data); })
      .catch((err) => { if (!ignore) setError(err.message); });
    return () => { ignore = true; };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const note = await addNote(title);
      setNotes((current) => [...current, note]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Notes</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">New note</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      <ul>
        {notes.map((note) => <li key={note.id}>{note.title}</li>)}
      </ul>
    </main>
  );
}
