import { useState } from "react";
import Button from "./Button";
import InputField from "./InputField";

function validate({ routineId, sets, reps, rest }) {
  const errors = {};
  if (!routineId) errors.routineId = "Choose a routine.";
  const s = Number(sets);
  const r = Number(reps);
  const t = Number(rest);
  if (!Number.isInteger(s) || s < 1 || s > 10) errors.sets = "Sets must be a whole number from 1 to 10.";
  if (!Number.isInteger(r) || r < 1 || r > 100) errors.reps = "Reps must be a whole number from 1 to 100.";
  if (rest === "" || !Number.isFinite(t) || t < 0 || t > 300) errors.rest = "Rest must be from 0 to 300 seconds.";
  return errors;
}

export default function AddToRoutineForm({ routines, onSubmit, onCancel }) {
  const [values, setValues] = useState({ routineId: routines[0]?.id ?? "", sets: "3", reps: "10", rest: "60" });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      routineId: values.routineId,
      sets: Number(values.sets),
      reps: Number(values.reps),
      rest: Number(values.rest),
    });
  }

  if (routines.length === 0) {
    return (
      <div className="mt-5 flex flex-col gap-4">
        <p className="text-ink-muted">You have no routines yet. Create one first, then come back to add exercises.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button to="/routines/new">Create a routine</Button>
        </div>
      </div>
    );
  }

  return (
    <form className="mt-5 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <InputField as="select" id="routine" name="routineId" label="Routine" value={values.routineId} onChange={handleChange} error={errors.routineId}>
        {routines.map((routine) => (
          <option key={routine.id} value={routine.id}>{routine.name}</option>
        ))}
      </InputField>
      <div className="grid grid-cols-2 gap-4">
        <InputField id="sets" label="Sets" type="number" min="1" max="10" value={values.sets} onChange={handleChange} error={errors.sets} />
        <InputField id="reps" label="Reps" type="number" min="1" max="100" value={values.reps} onChange={handleChange} error={errors.reps} />
      </div>
      <InputField
        id="rest"
        label="Rest between sets (seconds)"
        type="number"
        min="0"
        max="300"
        step="15"
        value={values.rest}
        onChange={handleChange}
        error={errors.rest}
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Add to routine</Button>
      </div>
    </form>
  );
}
