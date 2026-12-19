import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ExerciseForm from "../frontend/src/components/ExerciseForm";

test("duplicate names block review; a valid exercise needs confirmation", async () => {
  const user = userEvent.setup();
  const save = vi.fn();
  render(<ExerciseForm existingNames={["Plank"]} onSubmit={save} />);
  const name = screen.getByLabelText("Exercise name");
  await user.type(name, "plank");
  await user.click(screen.getByText("Review"));
  expect(screen.getByRole("alert").textContent).toContain("already exists");
  await user.clear(name);
  await user.type(name, "Side Plank");
  await user.click(screen.getByText("Review"));
  expect(save).not.toHaveBeenCalled();
  await user.click(screen.getByText("Add exercise"));
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ name: "Side Plank" }));
});
