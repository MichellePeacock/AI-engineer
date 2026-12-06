import { useEffect, useState } from "react";

// The board takes the API as a prop, so tests (and Storybook, and demos) can hand it the mock
export default function TaskBoard({ api }) {
  const [tasks, setTasks] = useState(null);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    api.listTasks()
      .then((list) => { if (!ignore) setTasks(list); })
      .catch((err) => { if (!ignore) setError(err.message); });
    return () => { ignore = true; };
  }, [api]);

  async function run(action) {
    setError("");
    try { await action(); } catch (err) { setError(err.message); }
  }

  const add = (event) => {
    event.preventDefault();
    run(async () => {
      const task = await api.createTask(title);
      setTasks((current) => [...current, task]);
      setTitle("");
    });
  };
  const toggle = (task) => run(async () => {
    const updated = await api.updateTask(task.id, { done: !task.done });
    setTasks((current) => current.map((t) => (t.id === task.id ? updated : t)));
  });
  const remove = (task) => run(async () => {
    await api.deleteTask(task.id);
    setTasks((current) => current.filter((t) => t.id !== task.id));
  });

  if (tasks === null && !error) return <p>Loading tasks...</p>;

  return (
    <section>
      <form onSubmit={add}>
        <label htmlFor="title">New task</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add task</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      <ul>
        {(tasks ?? []).map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggle(task)} />
              {task.title}
            </label>
            <button onClick={() => remove(task)} aria-label={`Delete ${task.title}`}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
