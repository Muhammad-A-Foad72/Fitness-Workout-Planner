import { useState } from "react";
import Button from "./Button";
import InputField from "./InputField";
import { DIFFICULTIES, EQUIPMENT, MUSCLES, capitalize } from "../utils";

export default function ExerciseForm({ initial, existingNames, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    name: initial?.name ?? "",
    muscle: initial?.muscle ?? MUSCLES[0],
    equipment: initial?.equipment ?? EQUIPMENT[0],
    difficulty: initial?.difficulty ?? DIFFICULTIES[0],
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = values.name.trim();
    const found = {};
    if (!name) found.name = "Enter an exercise name.";
    else if (name.length < 3) found.name = "The name must be at least 3 characters.";
    else if (existingNames.some((other) => other.toLowerCase() === name.toLowerCase())) {
      found.name = "An exercise with this name already exists.";
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({ ...values, name });
  }

  return (
    <form className="mt-5 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <InputField
        id="exercise-name"
        name="name"
        label="Exercise name"
        placeholder="For example, Incline Push-Up"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        data-autofocus
      />
      <InputField as="select" id="exercise-muscle" name="muscle" label="Muscle group" value={values.muscle} onChange={handleChange}>
        {MUSCLES.map((muscle) => (
          <option key={muscle} value={muscle}>{muscle}</option>
        ))}
      </InputField>
      <InputField as="select" id="exercise-equipment" name="equipment" label="Equipment" value={values.equipment} onChange={handleChange}>
        {EQUIPMENT.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </InputField>
      <InputField as="select" id="exercise-difficulty" name="difficulty" label="Difficulty" value={values.difficulty} onChange={handleChange}>
        {DIFFICULTIES.map((level) => (
          <option key={level} value={level}>{capitalize(level)}</option>
        ))}
      </InputField>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initial ? "Save changes" : "Add exercise"}</Button>
      </div>
    </form>
  );
}
