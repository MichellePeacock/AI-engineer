// api.js: talks to the API and nothing else.

const BASE_URL = "https://jsonplaceholder.typicode.com";

// Fetch JSON and throw a useful error if the response isn't ok.
export async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`The server replied with ${response.status}`);
  }
  return response.json();
}

// TODO: replace with a function for your own API's endpoint.
export function getPostsByUser(userId) {
  return getJSON(`${BASE_URL}/posts?userId=${encodeURIComponent(userId)}`);
}
