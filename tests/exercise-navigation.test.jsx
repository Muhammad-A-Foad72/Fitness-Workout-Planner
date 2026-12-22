import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import LibraryProvider from "../frontend/src/context/Library";
import Exercises from "../frontend/src/pages/Exercises";
import ExerciseDetail from "../frontend/src/pages/ExerciseDetail";
import { requestExercises } from "../frontend/src/services/exercises";
import seed from "../backend/data/exercises.json";

vi.mock("../frontend/src/services/exercises", () => ({ requestExercises: vi.fn() }));

const filtered = "?q=squat&muscle=Legs&equipment=Barbell&difficulty=intermediate&sort=name-desc";
const squat = seed.find(item => item.id === "barbell-back-squat");
const list = Array.from({ length: 7 }, (_, i) => ({
  ...squat, id: "squat-" + i, name: "Squat " + i,
}));

function Address() {
  const { pathname, search } = useLocation();
  return <span data-testid="address">{pathname + search}</span>;
}

const address = () => screen.getByTestId("address").textContent;

function openLibrary(search) {
  requestExercises.mockReset().mockResolvedValueOnce(list);
  render(
    <MemoryRouter initialEntries={["/exercises" + search]}>
      <LibraryProvider>
        <Address />
        <Routes>
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/exercises/:id" element={<ExerciseDetail />} />
        </Routes>
      </LibraryProvider>
    </MemoryRouter>
  );
  return userEvent.setup();
}

test("the details breadcrumb returns to the same filtered and sorted page", async () => {
  const user = openLibrary(filtered + "&page=2");
  requestExercises.mockResolvedValueOnce(list[0]);
  await user.click(await screen.findByRole("link", { name: /View details: Squat 0/ }));
  await user.click(await screen.findByRole("link", { name: "Exercise library" }));
  expect(address()).toBe("/exercises" + filtered + "&page=2");
  expect(await screen.findByText("Squat 0")).toBeTruthy();
  expect(screen.queryByText("Squat 6")).toBeNull();
});

test("a missing related exercise still links back to the filtered page", async () => {
  const user = openLibrary(filtered + "&page=2");
  requestExercises.mockResolvedValueOnce(list[0]).mockResolvedValueOnce(null);
  await user.click(await screen.findByRole("link", { name: /View details: Squat 0/ }));
  await user.click(await screen.findByRole("link", { name: /Squat 1/ }));
  await user.click(await screen.findByRole("link", { name: "Back to the library" }));
  expect(address()).toBe("/exercises" + filtered + "&page=2");
});

test.each([
  ["99", 2], ["-1", 1], ["0", 1], ["2abc", 1], ["2.5", 1], ["", 1],
])("normalizes page=%s in both the address and results", async (raw, page) => {
  openLibrary(filtered + "&page=" + raw);
  await screen.findByText("7 matching exercises · Page " + page + " of 2");
  const expected = "/exercises" + filtered + (page === 1 ? "" : "&page=2");
  await waitFor(() => expect(address()).toBe(expected));
});

test("empty results have no stale page parameter", async () => {
  openLibrary("?q=missing&page=4");
  await screen.findByText("No exercises match your search.");
  await waitFor(() => expect(address()).toBe("/exercises?q=missing"));
});

async function submitExercise(user) {
  await user.click(await screen.findByRole("button", { name: "Add exercise" }));
  const dialog = within(screen.getByRole("dialog"));
  await user.type(dialog.getByLabelText("Exercise name"), "New lift");
  await user.click(dialog.getByText("Review"));
  await user.click(dialog.getByText("Add exercise"));
  expect(requestExercises).toHaveBeenCalledWith("POST", null, expect.objectContaining({ name: "New lift" }));
}

test("a failed create leaves the previous search, filters and page intact", async () => {
  const user = openLibrary(filtered + "&page=2");
  requestExercises.mockRejectedValueOnce(new Error("Offline"));
  await submitExercise(user);
  expect((await screen.findByRole("alert")).textContent).toContain("undone");
  expect(address()).toBe("/exercises" + filtered + "&page=2");
  expect(screen.getByRole("searchbox").value).toBe("squat");
  expect(screen.getByText("Squat 0")).toBeTruthy();
});

test("successful create reveals the new exercise", async () => {
  const user = openLibrary(filtered);
  requestExercises.mockResolvedValueOnce([...list, { ...squat, id: "new-lift", name: "New lift" }]);
  await submitExercise(user);
  expect(await screen.findByText("New lift")).toBeTruthy();
  expect(address()).toBe("/exercises?q=New+lift");
});

test("a slow create does not overwrite a newer search", async () => {
  const user = openLibrary(filtered);
  const pending = Promise.withResolvers();
  requestExercises.mockReturnValueOnce(pending.promise);
  await submitExercise(user);
  await user.clear(screen.getByRole("searchbox"));
  await user.type(screen.getByRole("searchbox"), "other");
  await act(async () => pending.resolve([...list, { ...squat, id: "new-lift", name: "New lift" }]));
  expect(screen.getByRole("searchbox").value).toBe("other");
});
