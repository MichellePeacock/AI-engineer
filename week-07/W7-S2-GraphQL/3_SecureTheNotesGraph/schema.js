const { GraphQLError } = require("graphql");
const store = require("./store");

const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    notes: [Note!]!
  }

  type Note {
    id: ID!
    title: String!
    body: String!
    owner: User!
  }

  # TODO 1: input NoteInput with title: String! and body: String

  type Query {
    myNotes: [Note!]!
  }

  # TODO 2: type Mutation with
  #   addNote(input: NoteInput!): Note!
  #   deleteNote(id: ID!): Boolean!
`;

function requireUser(user) {
  if (!user) {
    throw new GraphQLError("Please log in", { extensions: { code: "UNAUTHENTICATED" } });
  }
  return user;
}

const resolvers = {
  Query: {
    myNotes: (_, __, { user }) => store.notesFor(requireUser(user).id),
  },

  // TODO 3: Mutation resolvers
  //   addNote: require a user; trim the title and reject empty ones with
  //     new GraphQLError("Title is required", { extensions: { code: "BAD_USER_INPUT" } });
  //     the owner comes from the context, never from the input
  //   deleteNote: require a user; if the note doesn't exist OR isn't theirs, return false;
  //     otherwise delete it and return true

  Note: {
    owner: (note) => store.userById(note.ownerId),
  },
  User: {
    // Only ever show a user's notes to that same user
    notes: (parent, _, { user }) => (user && user.id === parent.id ? store.notesFor(parent.id) : []),
  },
};

module.exports = { typeDefs, resolvers };
