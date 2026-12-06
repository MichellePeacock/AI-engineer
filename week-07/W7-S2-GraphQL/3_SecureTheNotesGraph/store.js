// An in-memory store, so this exercise is about GraphQL rather than databases.
let nextId = 3;
const users = {
  "alice-token": { id: "u1", name: "Alice" },
  "bob-token": { id: "u2", name: "Bob" },
};
let notes = [
  { id: "1", title: "Alice's shopping", body: "Milk", ownerId: "u1" },
  { id: "2", title: "Bob's plan", body: "Learn GraphQL", ownerId: "u2" },
];

module.exports = {
  // Real apps verify a JWT here (week 6). Fixed tokens keep this exercise focused.
  userFromAuthHeader: (header) => users[(header ?? "").replace(/^Bearer /, "")] ?? null,
  userById: (id) => Object.values(users).find((u) => u.id === id) ?? null,
  notesFor: (ownerId) => notes.filter((n) => n.ownerId === ownerId),
  findNote: (id) => notes.find((n) => n.id === id) ?? null,
  addNote: (note) => { const n = { id: String(nextId++), ...note }; notes.push(n); return n; },
  deleteNote: (id) => { notes = notes.filter((n) => n.id !== id); },
  reset: () => {
    nextId = 3;
    notes = [
      { id: "1", title: "Alice's shopping", body: "Milk", ownerId: "u1" },
      { id: "2", title: "Bob's plan", body: "Learn GraphQL", ownerId: "u2" },
    ];
  },
};
