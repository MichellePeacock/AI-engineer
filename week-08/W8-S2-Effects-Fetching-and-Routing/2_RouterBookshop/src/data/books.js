export const books = [
  { id: "dune", title: "Dune", author: "Frank Herbert", year: 1965 },
  { id: "hobbit", title: "The Hobbit", author: "J. R. R. Tolkien", year: 1937 },
  { id: "martian", title: "The Martian", author: "Andy Weir", year: 2011 },
  { id: "earthsea", title: "A Wizard of Earthsea", author: "Ursula K. Le Guin", year: 1968 },
  { id: "neuromancer", title: "Neuromancer", author: "William Gibson", year: 1984 },
];

export const findBook = (id) => books.find((book) => book.id === id);
