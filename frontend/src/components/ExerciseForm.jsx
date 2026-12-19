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
  const [step, setStep] = useState(1);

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
    else if (name.length > 60) found.name = "Use at most 60 characters.";
    else if (existingNames.some((other) => other.toLowerCase() === name.toLowerCase())) {
      found.name = "An exercise with this name already exists.";
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (step === 1) {
      setStep(2);
      return;
    }
    onSubmit({ ...values, name });
  }

  return (
    <form className="mt-5 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <p role="status">Step {step} of 2 · {step === 1 ? "Exercise details" : "Review"}</p>
      <progress className="progress" value={step} max="2" aria-label="Exercise form progress" />
      {step === 1 ? <>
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
      </> : <div className="rounded-xl bg-surface-muted p-4">
        <h3 className="font-semibold">{values.name}</h3>
        <p>{values.muscle} · {values.equipment} · {capitalize(values.difficulty)}</p>
      </div>}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        {step === 1 ? <Button variant="secondary" onClick={onCancel}>Cancel</Button> :
          <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>}
        <Button type="submit">{step === 1 ? "Review" : initial ? "Save changes" : "Add exercise"}</Button>
      </div>
    </form>
  );
}
