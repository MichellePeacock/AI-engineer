import { ApiError } from "./ApiError.js";

// Contract tests: one set of tests that any implementation of the API must pass.
// Today we run them against the mock. Point them at your real server in Week 9
// and you'll know the two agree.
export function contractTests(makeApi) {
  let api;
  beforeEach(() => { api = makeApi(); });

  test("lists the tasks", async () => {
    const tasks = await api.listTasks();
    expect(tasks).toEqual([
      { id: "t1", title: "Agree the API contract", done: true },
      { id: "t2", title: "Build the task list", done: false },
    ]);
  });

  test("creates a task with a trimmed title, not done", async () => {
    const task = await api.createTask("  Write the tests  ");
    expect(task).toEqual({ id: expect.any(String), title: "Write the tests", done: false });
    expect((await api.listTasks()).at(-1)).toEqual(task);
  });

  test.each([
    ["", "Title is required"],
    ["   ", "Title is required"],
    ["x".repeat(101), "Title must be 100 characters or fewer"],
  ])("rejects the title %s", async (title, message) => {
    const error = await api.createTask(title).catch((err) => err);
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(400);
    expect(error.message).toBe(message);
  });

  test("a 100-character title is fine", async () => {
    await expect(api.createTask("x".repeat(100))).resolves.toMatchObject({ done: false });
  });

  test("updates done", async () => {
    expect(await api.updateTask("t2", { done: true })).toEqual({ id: "t2", title: "Build the task list", done: true });
    expect((await api.listTasks())[1].done).toBe(true);
  });

  test("only done can change", async () => {
    const task = await api.updateTask("t2", { done: true, title: "Hacked", id: "zzz" });
    expect(task).toEqual({ id: "t2", title: "Build the task list", done: true });
  });

  test("deletes a task", async () => {
    expect(await api.deleteTask("t1")).toBeNull();
    expect((await api.listTasks()).map((t) => t.id)).toEqual(["t2"]);
  });

  test.each(["updateTask", "deleteTask"])("%s on a missing task is a 404", async (fn) => {
    const error = await api[fn]("nope", { done: true }).catch((err) => err);
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(404);
    expect(error.message).toBe("Task not found");
  });

  test("callers can't change stored data through a returned object", async () => {
    const [first] = await api.listTasks();
    first.title = "Changed by the caller";
    expect((await api.listTasks())[0].title).toBe("Agree the API contract");
  });
}
