import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import Icon from "../components/Icon";
import InputField from "../components/InputField";
import RoutineExerciseRow from "../components/RoutineExerciseRow";
import StickyBar from "../components/StickyBar";
import useLocalStorage from "../hooks/useLocalStorage";
import exercisesSeed from "../data/exercises.json";
import routinesSeed from "../data/routines.json";
import { DAYS, KEYS } from "../utils";

const EMPTY_FORM = { name: "", description: "", days: [] };

function minutesFor(items) {
  const seconds = items.reduce((sum, item) => {
    const sets = Number(item.sets) || 0;
    return sum + sets * 45 + Math.max(0, sets - 1) * (Number(item.rest) || 0);
  }, 0);
  return Math.round(seconds / 60);
}

function validate(form, items) {
  const errors = { items: {} };
  const name = form.name.trim();
  if (!name) errors.name = "Enter a routine name.";
  else if (name.length < 3) errors.name = "The name must be at least 3 characters.";
  if (form.days.length === 0) errors.days = "Pick at least one training day.";
  if (items.length === 0) errors.list = "Add at least one exercise.";
  for (const item of items) {
    const row = {};
    const sets = Number(item.sets);
    const reps = Number(item.reps);
    const rest = Number(item.rest);
    if (!Number.isInteger(sets) || sets < 1 || sets > 10) row.sets = "1 to 10";
    if (!Number.isInteger(reps) || reps < 1 || reps > 100) row.reps = "1 to 100";
    if (item.rest === "" || !Number.isFinite(rest) || rest < 0 || rest > 300) row.rest = "0 to 300";
    if (Object.keys(row).length > 0) errors.items[item.key] = row;
  }
  const hasItemErrors = Object.keys(errors.items).length > 0;
  const hasErrors = Boolean(errors.name || errors.days || errors.list) || hasItemErrors;
  return { errors, hasErrors };
}

export default function RoutineBuilder() {
  const [exercises] = useLocalStorage(KEYS.exercises, exercisesSeed);
  const [routines, setRoutines] = useLocalStorage(KEYS.routines, routinesSeed);
  const [form, setForm] = useState(EMPTY_FORM);
  const [items, setItems] = useState([]);
  const [pick, setPick] = useState("");
  const [errors, setErrors] = useState({ items: {} });
  const [saved, setSaved] = useState("");
  const nextKey = useRef(1);

  const byId = Object.fromEntries(exercises.map((exercise) => [exercise.id, exercise]));
  const totalSets = items.reduce((sum, item) => sum + (Number(item.sets) || 0), 0);
  const minutes = minutesFor(items);
  const dayLabels = DAYS.filter((day) => form.days.includes(day.id)).map((day) => day.label);

  function handleField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSaved("");
  }

  function toggleDay(dayId) {
    setForm((prev) => ({
      ...prev,
      days: prev.days.includes(dayId) ? prev.days.filter((d) => d !== dayId) : [...prev.days, dayId],
    }));
    if (errors.days) setErrors((prev) => ({ ...prev, days: undefined }));
  }

  function addExercise() {
    if (!pick) return;
    const key = nextKey.current;
    nextKey.current += 1;
    setItems((prev) => [...prev, { key, exerciseId: pick, sets: "3", reps: "10", rest: "60" }]);
    setPick("");
    if (errors.list) setErrors((prev) => ({ ...prev, list: undefined }));
    setSaved("");
  }

  function changeItem(key, field, value) {
    setItems((prev) => prev.map((item) => (item.key === key ? { ...item, [field]: value } : item)));
    if (errors.items[key]?.[field]) {
      setErrors((prev) => ({ ...prev, items: { ...prev.items, [key]: { ...prev.items[key], [field]: undefined } } }));
    }
  }

  function moveItem(key, direction) {
    setItems((prev) => {
      const from = prev.findIndex((item) => item.key === key);
      const to = from + direction;
      if (to < 0 || to >= prev.length) return prev;
      const next = [...prev];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  }

  function removeItem(key) {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = validate(form, items);
    setErrors(result.errors);
    if (result.hasErrors) return;
    setRoutines((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        name: form.name.trim(),
        description: form.description.trim(),
        days: form.days,
        exercises: items.map((item) => ({
          exerciseId: item.exerciseId,
          sets: Number(item.sets),
          reps: Number(item.reps),
          rest: Number(item.rest),
        })),
      },
    ]);
    setSaved(form.name.trim());
    setForm(EMPTY_FORM);
    setItems([]);
    setErrors({ items: {} });
  }

  function deleteRoutine(id) {
    setRoutines((prev) => prev.filter((routine) => routine.id !== id));
  }

  const errorCount = Object.values(errors.items).filter(Boolean).length + ["name", "days", "list"].filter((k) => errors[k]).length;

  return (
    <>
      <div>
        <h1 className="page-title">Create routine</h1>
        <p className="mt-1 text-ink-muted">Build the plan you will follow in the gym.</p>
      </div>

      {saved && (
        <p className="flex items-center gap-2 font-medium text-success" role="status">
          <Icon name="check" className="size-5" />
          &ldquo;{saved}&rdquo; saved. You can find it in your routines below.
        </p>
      )}
      {errorCount > 0 && (
        <p className="flex items-center gap-2 font-medium text-danger" role="alert">
          <Icon name="triangle-alert" className="size-5" />
          Fix the highlighted fields before saving.
        </p>
      )}

      <form id="routine-form" className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6" onSubmit={handleSubmit} noValidate>
        <div className="flex min-w-0 flex-1 flex-col gap-4 xl:gap-6">
          <section className="card xl:hidden" aria-labelledby="summary-mobile-title">
            <h2 id="summary-mobile-title" className="sr-only">Summary</h2>
            <dl className="grid grid-cols-3 gap-2">
              {[["exercises", items.length], ["sets", totalSets], ["minutes", minutes]].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse rounded-xl bg-surface-muted px-3 py-2">
                  <dt className="text-sm text-ink-muted">{label}</dt>
                  <dd className="font-display text-xl font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="card flex flex-col gap-5" aria-labelledby="details-title">
            <h2 id="details-title" className="section-title">Details</h2>
            <InputField
              id="name"
              label="Routine name"
              hint="Required. Shown on your dashboard."
              value={form.name}
              onChange={handleField}
              error={errors.name}
            />
            <InputField
              as="textarea"
              id="description"
              label="Description (optional)"
              rows={3}
              className="h-auto min-h-24 py-3"
              value={form.description}
              onChange={handleField}
            />
            <fieldset>
              <legend className="field-label">Training days</legend>
              <div className="mt-1 flex flex-wrap gap-x-4">
                {DAYS.map((day) => (
                  <label key={day.id} className="option">
                    <input type="checkbox" className="check" checked={form.days.includes(day.id)} onChange={() => toggleDay(day.id)} />
                    {day.label}
                  </label>
                ))}
              </div>
              {errors.days && (
                <p className="field-error" role="alert">
                  <Icon name="triangle-alert" className="size-5" />
                  {errors.days}
                </p>
              )}
            </fieldset>
          </section>

          <section className="card flex flex-col gap-4" aria-labelledby="exercises-title">
            <div>
              <h2 id="exercises-title" className="section-title">Exercises</h2>
              <p className="text-sm text-ink-muted">{items.length} exercises · {totalSets} sets</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label htmlFor="pick" className="field-label">Add an exercise</label>
                <select id="pick" className="field" value={pick} onChange={(event) => setPick(event.target.value)}>
                  <option value="">Choose from the library…</option>
                  {exercises.map((exercise) => (
                    <option key={exercise.id} value={exercise.id}>{exercise.name}</option>
                  ))}
                </select>
              </div>
              <Button variant="secondary" icon="plus" onClick={addExercise} disabled={!pick}>Add exercise</Button>
            </div>
            {errors.list && (
              <p className="field-error" role="alert">
                <Icon name="triangle-alert" className="size-5" />
                {errors.list}
              </p>
            )}
            {items.length > 0 && (
              <ol className="@container flex flex-col gap-3">
                {items.map((item, index) => (
                  <RoutineExerciseRow
                    key={item.key}
                    item={item}
                    exercise={byId[item.exerciseId]}
                    index={index}
                    count={items.length}
                    errors={errors.items[item.key]}
                    onChange={changeItem}
                    onMove={moveItem}
                    onRemove={removeItem}
                  />
                ))}
              </ol>
            )}
          </section>
        </div>

        <aside className="hidden flex-col gap-6 xl:sticky xl:top-8 xl:flex xl:w-80 xl:shrink-0" aria-labelledby="summary-title">
          <section className="card flex flex-col gap-4">
            <h2 id="summary-title" className="section-title">Summary</h2>
            <dl className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Exercises</dt><dd className="font-medium">{items.length}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Total sets</dt><dd className="font-medium">{totalSets}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Estimated time</dt><dd className="font-medium">About {minutes} min</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Training days</dt><dd className="font-medium">{dayLabels.length ? dayLabels.join(", ") : "None"}</dd></div>
            </dl>
            <div className="flex flex-col gap-3 border-t border-line pt-4">
              <Button type="submit" icon="check" className="w-full">Save routine</Button>
              <Button to="/dashboard" variant="secondary" className="w-full">Cancel</Button>
            </div>
          </section>
          <p className="flex gap-3 rounded-2xl bg-primary-soft p-4 text-sm md:p-6">
            <Icon name="info" className="size-5 text-primary" />
            Put the hardest lift first, while you are fresh.
          </p>
        </aside>
      </form>

      <section className="card flex flex-col gap-4" aria-labelledby="saved-title">
        <h2 id="saved-title" className="section-title">Your routines</h2>
        {routines.length === 0 ? (
          <p className="text-ink-muted">No routines yet. Build your first one above.</p>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {routines.map((routine) => (
              <li key={routine.id} className="flex items-start justify-between gap-3 rounded-xl border border-line p-4">
                <div className="min-w-0">
                  <p className="font-medium">{routine.name}</p>
                  <p className="text-sm text-ink-muted">
                    {routine.exercises.length} exercises · {routine.exercises.reduce((s, e) => s + e.sets, 0)} sets
                  </p>
                  {routine.days.length > 0 && (
                    <p className="text-sm text-ink-muted">
                      {DAYS.filter((d) => routine.days.includes(d.id)).map((d) => d.label).join(", ")}
                    </p>
                  )}
                  <Link to="/workout" className="link mt-2 inline-block text-sm">Start this workout</Link>
                </div>
                <button type="button" className="icon-btn text-danger" aria-label={`Delete routine ${routine.name}`} onClick={() => deleteRoutine(routine.id)}>
                  <Icon name="trash" className="size-5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <StickyBar>
        <Button to="/dashboard" variant="secondary">Cancel</Button>
        <Button type="submit" form="routine-form" icon="check" className="flex-1">Save routine</Button>
      </StickyBar>
    </>
  );
}
