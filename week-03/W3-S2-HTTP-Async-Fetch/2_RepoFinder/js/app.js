const form = document.querySelector("#user-form");
const input = document.querySelector("#username");
const list = document.querySelector("#repos");

// TODO 1: getRepos(username)
// Build the URL https://api.github.com/users/<username>/repos
// (or "data/repos-sample.json" if you've hit the rate limit),
// fetch it with await, then return await response.json()
async function getRepos(username) {
}

// TODO 2: renderRepos(repos)
// Clear the list, then add one <li class="repo"> per repo containing:
//   - an <a> with the repo name as its text and html_url as its href
//   - a <p> with the description, or "No description" if it's null
function renderRepos(repos) {
}

// TODO 3: on submit, prevent the reload, read and trim the username,
// then call getRepos and pass the result to renderRepos.
// The handler needs to be async so it can await getRepos.
form.addEventListener("submit", async (event) => {
});
