const { ApolloServer } = require("@apollo/server");
const { typeDefs, resolvers } = require("../schema");

let server;
beforeAll(() => { server = new ApolloServer({ typeDefs, resolvers }); });

async function run(query, variables) {
  const res = await server.executeOperation({ query, variables });
  return res.body.singleResult;
}

test("lists books", async () => {
  const { data } = await run("{ books { title } }");
  expect(data.books).toHaveLength(4);
});

test("gets one book by id, with its author", async () => {
  const { data, errors } = await run("query($id: ID!) { book(id: $id) { title author { name } } }", { id: "b3" });
  expect(errors).toBeUndefined();
  expect(data.book).toEqual({ title: "Dune", author: { name: "Frank Herbert" } });
});

test("returns null for a book that doesn't exist", async () => {
  const { data } = await run('{ book(id: "nope") { title } }');
  expect(data.book).toBeNull();
});

test("lists authors with their books", async () => {
  const { data, errors } = await run("{ authors { name books { title } } }");
  expect(errors).toBeUndefined();
  const leGuin = data.authors.find((a) => a.name === "Ursula K. Le Guin");
  expect(leGuin.books.map((b) => b.title)).toEqual(["A Wizard of Earthsea", "The Left Hand of Darkness"]);
});
