import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LibraryProvider, { useLibrary } from "../frontend/src/context/Library";
import { requestExercises } from "../frontend/src/services/exercises";

vi.mock("../frontend/src/services/exercises", () => ({ requestExercises: vi.fn() }));

function List() {
  const { exercises, change } = useLibrary();
  return exercises.map(item => <button key={item.id} onClick={() => change("DELETE", item)}>{item.name}</button>);
}

test("failed load offers retry and failed delete restores the exercise", async () => {
  const user = userEvent.setup();
  const pending = Promise.withResolvers();
  requestExercises.mockRejectedValueOnce(new Error("Offline"))
    .mockResolvedValueOnce([{ id: "plank", name: "Plank" }])
    .mockReturnValueOnce(pending.promise);
  render(<LibraryProvider><List /></LibraryProvider>);
  await user.click(await screen.findByText("Retry"));
  await user.click(await screen.findByText("Plank"));
  expect(screen.queryByText("Plank")).toBeNull();
  await act(async () => pending.reject(new Error("Offline")));
  expect(screen.getByRole("alert").textContent).toContain("undone");
  expect(screen.getByText("Plank")).toBeTruthy();
});
