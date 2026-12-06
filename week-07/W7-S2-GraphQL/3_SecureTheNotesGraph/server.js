const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const { typeDefs, resolvers } = require("./schema");
const { userFromAuthHeader } = require("./store");

// TODO 4: add validationRules: [depthLimit(5)] (require("graphql-depth-limit")),
//         and turn introspection off when NODE_ENV is "production"
function createServer() {
  return new ApolloServer({ typeDefs, resolvers });
}

if (require.main === module) {
  startStandaloneServer(createServer(), {
    listen: { port: 4000 },
    context: async ({ req }) => ({ user: userFromAuthHeader(req.headers.authorization) }),
  }).then(({ url }) => console.log(`Notes graph at ${url}`));
}

module.exports = { createServer };
