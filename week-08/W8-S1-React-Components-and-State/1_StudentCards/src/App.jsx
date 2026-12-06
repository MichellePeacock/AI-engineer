import Student from "./components/Student.jsx";
import { students } from "./data/students.js";

export default function App() {
  // TODO 4: render an <h2> that says how many students there are, for example "5 students"
  // TODO 5: map over students and render an <li> containing a <Student /> for each one,
  //         passing name, age and course as props. Give each <li> key={student.id}
  return (
    <main>
      <h1>Student cards</h1>
      <ul className="cards"></ul>
    </main>
  );
}
