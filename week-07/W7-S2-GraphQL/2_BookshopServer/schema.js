const { authors, books } = require("./data");

const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    # TODO 1: author: Author!
  }

  # TODO 2: type Author with id, name and books: [Book!]!

  type Query {
    books: [Book!]!
    # TODO 3: book(id: ID!): Book
    # TODO 4: authors: [Author!]!
  }
`;

const resolvers = {
  Query: {
    books: () => books,
    // TODO 3 and 4
  },
  // TODO 5: Book.author finds the author whose id matches book.authorId
  // TODO 6: Author.books filters the books by author.id
};

module.exports = { typeDefs, resolvers };
