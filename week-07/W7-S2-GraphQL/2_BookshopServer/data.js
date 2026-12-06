const authors = [
  { id: "a1", name: "Ursula K. Le Guin" },
  { id: "a2", name: "Frank Herbert" },
  { id: "a3", name: "Andy Weir" },
];

const books = [
  { id: "b1", title: "A Wizard of Earthsea", authorId: "a1" },
  { id: "b2", title: "The Left Hand of Darkness", authorId: "a1" },
  { id: "b3", title: "Dune", authorId: "a2" },
  { id: "b4", title: "The Martian", authorId: "a3" },
];

module.exports = { authors, books };
