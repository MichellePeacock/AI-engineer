// This works on the happy path only. Make it robust.
// Problems to fix:
//   1. No loading state, and the button can be clicked again while the request runs
//   2. A 404 or 403 response isn't detected: fetch only throws on network errors
//   3. No message when the user has no repos
//   4. API data is rendered with innerHTML (try data/repos-sample.json and see)
//   5. No try and catch, so a network failure breaks silently

const form = document.querySelector("#user-form");
const input = document.querySelector("#username");
const button = form.querySelector("button");
const status = document.querySelector("#status");
const list = document.querySelector("#repos");

// Use these while testing, instead of the real API:
//   "data/repos-sample.json"   success, with an XSS payload
//   "data/repos-empty.json"    no repos
//   "data/does-not-exist.json" 404
function urlFor(username) {
  return `https://api.github.com/users/${username}/repos`;
}

async function getRepos(username) {
  const response = await fetch(urlFor(username));
  return await response.json();
}

function renderRepos(repos) {
  let html = "";
  repos.forEach((repo) => {
    html += `<li class="repo"><a href="${repo.html_url}">${repo.name}</a><p>${repo.description}</p></li>`;
  });
  list.innerHTML = html;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = input.value.trim();
  const repos = await getRepos(username);
  renderRepos(repos);
});
