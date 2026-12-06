// app.js: holds the state and wires up the events.
import { getPostsByUser } from "./api.js";
import { render } from "./render.js";

const state = {
  status: "idle", // idle, loading, success or error
  results: [],
  error: "",
};

function setState(changes) {
  Object.assign(state, changes);
  render(state);
}

// TODO: change the validation to suit your app.
function validate(query) {
  if (query === "") return "Enter a user id.";
  if (!/^([1-9]|10)$/.test(query)) return "User ids run from 1 to 10.";
  return "";
}

document.querySelector("#search-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = document.querySelector("#query").value.trim();

  const problem = validate(query);
  if (problem) {
    setState({ status: "error", error: problem, results: [] });
    return;
  }

  setState({ status: "loading", error: "" });
  try {
    const results = await getPostsByUser(query);
    setState({ status: "success", results });
  } catch (error) {
    setState({ status: "error", error: `Something went wrong: ${error.message}`, results: [] });
  }
});

render(state);
