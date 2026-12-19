import { useState } from "react";
import Button from "./Button";
import InputField from "./InputField";
import { MUSCLES, dateKey } from "../utils";

export default function LogWorkoutForm({ onSave, onCancel }) {
  const [values, setValues] = useState({ routine: "", minutes: "", calories: "", muscleGroup: MUSCLES[0] });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const routine = values.routine.trim();
    const minutes = Number(values.minutes);
    const calories = Number(values.calories);
    const found = {};
    if (!routine) found.routine = "Enter a workout name.";
    if (!Number.isSafeInteger(minutes) || minutes < 1) found.minutes = "Enter a whole number of minutes greater than zero.";
    if (!values.calories || !Number.isSafeInteger(calories) || calories < 0) {
      found.calories = "Enter zero or a positive whole number of calories.";
    }
    setErrors(found);
    if (Object.keys(found).length) return;

    onSave({
      id: `w-${crypto.randomUUID()}`,
      date: dateKey(new Date()),
      routine,
      duration_min: minutes,
      est_calories_kcal: calories,
      exercises: [],
      muscleGroup: values.muscleGroup,
    });
  }

  return (
    <form className="mt-5 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <InputField id="routine" label="Workout name" value={values.routine} onChange={handleChange} error={errors.routine} required />
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField id="minutes" label="Duration (minutes)" type="number" min="1" value={values.minutes} onChange={handleChange} error={errors.minutes} required />
        <InputField id="calories" label="Estimated calories" type="number" min="0" value={values.calories} onChange={handleChange} error={errors.calories} required />
      </div>
      <InputField id="muscleGroup" label="Primary muscle group" as="select" value={values.muscleGroup} onChange={handleChange}>
        {MUSCLES.map((muscle) => <option key={muscle}>{muscle}</option>)}
      </InputField>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save workout</Button>
      </div>
    </form>
  );
}
