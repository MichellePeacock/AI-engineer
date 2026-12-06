// Fetches a user's public repositories from the GitHub API.
async function getUserRepos(username) {
  if (!username) {
    throw new Error("Username is required");
  }

  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Could not reach GitHub");
  }

  if (response.status === 404) {
    throw new Error(`User ${username} not found`);
  }
  if (response.status === 403 || response.status === 429) {
    throw new Error("GitHub rate limit reached, try again later");
  }
  if (!response.ok) {
    throw new Error(`GitHub replied with ${response.status}`);
  }

  return response.json();
}

module.exports = { getUserRepos };
