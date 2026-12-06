// Run in mongosh: load("seed.js")
db = db.getSiblingDB("bookshop");
db.books.drop();
db.books.insertMany([
  { title: "Dune", price: 9.99, stock: 2, published: 1965, tags: ["sci-fi", "classic"], author: { name: "Frank Herbert", born: 1920 } },
  { title: "The Left Hand of Darkness", price: 8.99, stock: 3, published: 1969, tags: ["sci-fi"], author: { name: "Ursula K. Le Guin", born: 1929 } },
  { title: "A Wizard of Earthsea", price: 7.99, stock: 5, published: 1968, tags: ["fantasy"], author: { name: "Ursula K. Le Guin", born: 1929 } },
  { title: "Neuromancer", price: 10.99, stock: 0, published: 1984, tags: ["sci-fi", "cyberpunk"], author: { name: "William Gibson", born: 1948 } },
  { title: "The Hobbit", price: 6.99, stock: 7, published: 1937, tags: ["fantasy", "classic"], author: { name: "J. R. R. Tolkien", born: 1892 } },
  { title: "Brave New World", price: 8.49, stock: 0, published: 1932, tags: ["dystopia", "classic"], author: { name: "Aldous Huxley", born: 1894 } },
  { title: "The Martian", price: 11.99, stock: 4, published: 2011, tags: ["sci-fi"], author: { name: "Andy Weir", born: 1972 } },
  { title: "Clean Code", price: 29.99, stock: 6, published: 2008, tags: ["programming"], author: { name: "Robert C. Martin", born: 1952 } },
  { title: "The Pragmatic Programmer", price: 34.99, stock: 3, published: 1999, tags: ["programming", "classic"], author: { name: "Andy Hunt", born: 1964 } },
  { title: "Designing Data-Intensive Applications", price: 39.99, stock: 1, published: 2017, tags: ["programming", "databases"], author: { name: "Martin Kleppmann", born: 1983 } },
]);
print(`Loaded ${db.books.countDocuments()} books`);
