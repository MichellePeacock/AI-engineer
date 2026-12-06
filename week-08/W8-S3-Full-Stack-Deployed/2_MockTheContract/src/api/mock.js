import { ApiError } from "./ApiError.js";

export const seedTasks = [
  { id: "t1", title: "Agree the API contract", done: true },
  { id: "t2", title: "Build the task list", done: false },
];

// A pretend server that follows API-CONTRACT.md exactly, so the front end can be built
// before the back end exists. Every function is async, like a real network call.
export function createMockApi(seed = seedTasks) {
  // A private copy, so tests and the seed never share objects
  let tasks = seed.map((task) => ({ ...task }));
  let nextId = 1;

  return {
    async listTasks() {
      // TODO 1: return copies of the tasks (map each to { ...task }), so callers can't
      //   change the "server's" data by editing what they get back
      throw new ApiError(501, "Not implemented");
    },

    async createTask(title) {
      // TODO 2: follow the contract. Trim the title.
      //   blank -> throw new ApiError(400, "Title is required")
      //   over 100 characters -> throw new ApiError(400, "Title must be 100 characters or fewer")
      //   otherwise add { id: `new-${nextId++}`, title, done: false } and return a copy
      throw new ApiError(501, "Not implemented");
    },

    async updateTask(id, changes) {
      // TODO 3: find the task, or throw new ApiError(404, "Task not found").
      //   Only the done field may change. Return a copy of the updated task.
      throw new ApiError(501, "Not implemented");
    },

    async deleteTask(id) {
      // TODO 4: remove the task and return null, or throw a 404 like updateTask
      throw new ApiError(501, "Not implemented");
    },
  };
}
