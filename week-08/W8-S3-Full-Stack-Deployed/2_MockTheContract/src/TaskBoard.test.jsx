import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskBoard from "./TaskBoard.jsx";
import { createMockApi } from "./api/mock.js";

test("shows the tasks from the API", async () => {
  render(<TaskBoard api={createMockApi()} />);
  expect(await screen.findByLabelText("Agree the API contract")).toBeChecked();
  expect(screen.getByLabelText("Build the task list")).not.toBeChecked();
});

test("adds a task", async () => {
  const user = userEvent.setup();
  render(<TaskBoard api={createMockApi()} />);
  await user.type(await screen.findByLabelText("New task"), "Deploy it");
  await user.click(screen.getByRole("button", { name: "Add task" }));
  expect(await screen.findByLabelText("Deploy it")).toBeInTheDocument();
});

test("shows the contract's error for a blank title", async () => {
  const user = userEvent.setup();
  render(<TaskBoard api={createMockApi()} />);
  await user.click(await screen.findByRole("button", { name: "Add task" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Title is required");
});

test("ticks and deletes tasks", async () => {
  const user = userEvent.setup();
  render(<TaskBoard api={createMockApi()} />);
  await user.click(await screen.findByLabelText("Build the task list"));
  expect(await screen.findByLabelText("Build the task list")).toBeChecked();
  await user.click(screen.getByRole("button", { name: "Delete Agree the API contract" }));
  expect(screen.queryByLabelText("Agree the API contract")).not.toBeInTheDocument();
});
