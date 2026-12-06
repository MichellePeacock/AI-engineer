// Pretend these came from GET /api/profiles. Other users wrote every field.
export const profiles = [
  {
    id: 1,
    name: "Sam Taylor",
    bio: "I build <strong>secure</strong> web apps and teach <em>React</em>.",
    website: "https://example.com/sam",
  },
  {
    id: 2,
    name: "Mallory",
    bio: 'Hello! <img src="x" onerror="alert(`Your session belongs to Mallory`)">',
    website: "javascript:alert('Clicked a javascript: link')",
  },
  {
    id: 3,
    name: "Trent",
    bio: '<b onclick="alert(1)">Click my name</b><script>alert("script")</script>',
    website: "data:text/html,<script>alert('data URL')</script>",
  },
];
