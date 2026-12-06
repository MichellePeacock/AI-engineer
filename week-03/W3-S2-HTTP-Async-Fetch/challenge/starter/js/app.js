// Endpoints
//   Profile: https://api.github.com/users/<username>
//   Repos:   https://api.github.com/users/<username>/repos
// Rate limit: 60 requests an hour per IP address without a key. Each search uses two.

async function getProfile(username) {
}

async function getRepos(username) {
}

function renderProfile(profile) {
  // avatar (with alt text), name (or login if name is null), bio, followers
}

function renderRepos(repos) {
  // sort a copy by stargazers_count, highest first: [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)
}

// Submit handler: validate, show loading, fetch both, render, handle errors
