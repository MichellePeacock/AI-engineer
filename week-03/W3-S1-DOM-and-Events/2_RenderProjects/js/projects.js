// Sample data. Swap in your own projects.js from the Week 2 challenge when this works.
const projects = [
  { title: "Portfolio site", year: 2026, tags: ["html", "css"], url: "https://example.com/portfolio" },
  { title: "Basket calculator", year: 2026, tags: ["javascript"], url: "https://example.com/basket" },
  { title: "Coffee orders", year: 2026, tags: ["javascript", "data"], url: "https://example.com/coffee" },
  // Imagine this title came from a form or an API. It's an XSS payload.
  { title: "<img src=x onerror=\"alert('XSS: this code ran in your page')\">", year: 2026, tags: ["security"], url: "https://example.com/xss" },
];
