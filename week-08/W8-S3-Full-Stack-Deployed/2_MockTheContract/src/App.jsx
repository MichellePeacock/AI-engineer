import TaskBoard from "./TaskBoard.jsx";
import { api } from "./api/index.js";

export default function App() {
  return (
    <main>
      <h1>Tasks</h1>
      <TaskBoard api={api} />
    </main>
  );
}
