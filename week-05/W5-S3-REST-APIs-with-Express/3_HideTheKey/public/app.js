// The browser only ever talks to YOUR server. It never sees the key.
const button = document.querySelector("#get-quote");
const output = document.querySelector("#quote");

button.addEventListener("click", async () => {
  output.textContent = "Loading...";
  try {
    const response = await fetch("/api/quote");
    const data = await response.json();
    output.textContent = response.ok ? data.quote : data.error;
  } catch {
    output.textContent = "Could not reach the server.";
  }
});
