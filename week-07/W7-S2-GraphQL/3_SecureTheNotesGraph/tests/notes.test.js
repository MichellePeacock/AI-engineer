const { createServer } = require("../server");
const store = require("../store");

const ALICE = { user: { id: "u1", name: "Alice" } };
const BOB = { user: { id: "u2", name: "Bob" } };
const NOBODY = { user: null };

let server;
beforeAll(() => { server = createServer(); });
beforeEach(() => store.reset());

async function run(query, variables, contextValue) {
  const res = await server.executeOperation({ query, variables }, { contextValue });
  return res.body.singleResult;
}

test("myNotes needs a user", async () => {
  const { errors } = await run("{ myNotes { title } }", {}, NOBODY);
  expect(errors[0].extensions.code).toBe("UNAUTHENTICATED");
});

test("users see only their own notes", async () => {
  const { data } = await run("{ myNotes { title } }", {}, ALICE);
  expect(data.myNotes).toEqual([{ title: "Alice's shopping" }]);
});

const ADD = "mutation($input: NoteInput!) { addNote(input: $input) { title owner { name } } }";

test("adds a note owned by the logged-in user", async () => {
  const { data, errors } = await run(ADD, { input: { title: "  New idea  " } }, ALICE);
  expect(errors).toBeUndefined();
  expect(data.addNote).toEqual({ title: "New idea", owner: { name: "Alice" } });
});

test("rejects an empty title", async () => {
  const { errors } = await run(ADD, { input: { title: "   " } }, ALICE);
  expect(errors[0].extensions.code).toBe("BAD_USER_INPUT");
});

test("adding needs a user", async () => {
  const { errors } = await run(ADD, { input: { title: "Hi" } }, NOBODY);
  expect(errors[0].extensions.code).toBe("UNAUTHENTICATED");
});

const DELETE = "mutation($id: ID!) { deleteNote(id: $id) }";

test("a user can delete their own note", async () => {
  const { data } = await run(DELETE, { id: "1" }, ALICE);
  expect(data.deleteNote).toBe(true);
});

test("a user can't delete someone else's note", async () => {
  const { data } = await run(DELETE, { id: "2" }, ALICE);
  expect(data.deleteNote).toBe(false);
  const bobs = await run("{ myNotes { title } }", {}, BOB);
  expect(bobs.data.myNotes).toHaveLength(1);
});

test("rejects a query nested more than 5 levels deep", async () => {
  const deep = "{ myNotes { owner { notes { owner { notes { owner { notes { title } } } } } } } }";
  const { errors } = await run(deep, {}, ALICE);
  expect(errors).toBeDefined();
  expect(errors[0].message).toMatch(/depth/i);
});
