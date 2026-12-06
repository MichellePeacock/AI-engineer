// render.js: turns state into elements and nothing else.

const status = document.querySelector("#status");
const results = document.querySelector("#results");
const button = document.querySelector("#search-form button");

export function render(state) {
  button.disabled = state.status === "loading";
  results.replaceChildren();

  if (state.status === "loading") {
    status.textContent = "Loading...";
  } else if (state.status === "error") {
    status.textContent = state.error;
  } else if (state.status === "success" && state.results.length === 0) {
    status.textContent = "No results. Try a different search.";
  } else if (state.status === "success") {
    status.textContent = `${state.results.length} results`;
    state.results.forEach((item) => results.append(renderCard(item)));
  } else {
    status.textContent = "";
  }
}

// TODO: change this to match your API's data shape.
function renderCard(post) {
  const card = document.createElement("article");
  card.className = "card";
  const title = document.createElement("h2");
  title.textContent = post.title;
  const body = document.createElement("p");
  body.textContent = post.body;
  card.append(title, body);
  return card;
}
