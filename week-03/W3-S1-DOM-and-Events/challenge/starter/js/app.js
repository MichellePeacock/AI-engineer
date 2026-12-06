// Each task: { id: number, title: string, done: boolean }
let tasks = [];

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const message = document.querySelector("#message");
const list = document.querySelector("#task-list");

function render() {
  // Rebuild the list from the tasks array. Each li needs:
  // the title (textContent), a Done button and a Delete button, and data-id set to the task's id
}

// Add: validate (not empty, not a duplicate), then push and render

// Complete and delete: one click listener on the list (event delegation)

render();
