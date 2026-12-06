import { useMemo, useState } from "react";
import Button from "../components/Button";
import ExerciseCard from "../components/ExerciseCard";
import ExerciseForm from "../components/ExerciseForm";
import FilterGroup from "../components/FilterGroup";
import Icon from "../components/Icon";
import Modal from "../components/Modal";
import useLocalStorage from "../hooks/useLocalStorage";
import exercisesSeed from "../data/exercises.json";
import { DIFFICULTIES, EQUIPMENT, KEYS, MUSCLES, capitalize, slugify } from "../utils";

const DIFFICULTY_RANK = { beginner: 0, intermediate: 1, advanced: 2 };

const SORTS = {
  "name-asc": { label: "Name, A to Z", compare: (a, b) => a.name.localeCompare(b.name) },
  "name-desc": { label: "Name, Z to A", compare: (a, b) => b.name.localeCompare(a.name) },
  difficulty: {
    label: "Difficulty, easiest first",
    compare: (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] || a.name.localeCompare(b.name),
  },
  muscle: { label: "Muscle group", compare: (a, b) => a.muscle.localeCompare(b.muscle) || a.name.localeCompare(b.name) },
};

const toggle = (list, value) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

export default function Exercises() {
  const [exercises, setExercises] = useLocalStorage(KEYS.exercises, exercisesSeed);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name-asc");
  const [muscles, setMuscles] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [formTarget, setFormTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    return exercises
      .filter((exercise) => !text || exercise.name.toLowerCase().includes(text))
      .filter((exercise) => muscles.length === 0 || muscles.includes(exercise.muscle))
      .filter((exercise) => equipment.length === 0 || equipment.includes(exercise.equipment))
      .filter((exercise) => difficulties.length === 0 || difficulties.includes(exercise.difficulty))
      .sort(SORTS[sort].compare);
  }, [exercises, query, sort, muscles, equipment, difficulties]);

  const filtersActive = muscles.length + equipment.length + difficulties.length > 0 || query !== "";

  function clearFilters() {
    setQuery("");
    setMuscles([]);
    setEquipment([]);
    setDifficulties([]);
  }

  function saveExercise(values) {
    if (formTarget === "new") {
      const taken = new Set(exercises.map((exercise) => exercise.id));
      const base = slugify(values.name) || "exercise";
      let id = base;
      for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`;
      setExercises((prev) => [
        ...prev,
        {
          id,
          ...values,
          videoSeconds: 0,
          steps: [],
          safety: [],
          primaryMuscles: [values.muscle],
          secondaryMuscles: [],
          typicalSets: "3 × 10",
          custom: true,
        },
      ]);
    } else {
      setExercises((prev) =>
        prev.map((exercise) =>
          exercise.id === formTarget.id
            ? { ...exercise, ...values, primaryMuscles: exercise.custom ? [values.muscle] : exercise.primaryMuscles }
            : exercise
        )
      );
    }
    setFormTarget(null);
  }

  function confirmDelete() {
    setExercises((prev) => prev.filter((exercise) => exercise.id !== deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <h1 className="page-title">Exercise library</h1>
          <p className="mt-1 text-ink-muted">
            {exercises.length} exercises with steps, target muscles and safety tips.
          </p>
        </div>
        <Button icon="plus" onClick={() => setFormTarget("new")}>Add exercise</Button>
      </div>

      <div role="search" className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <label htmlFor="search" className="field-label">Search exercises</label>
          <div className="relative mt-2">
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-muted" />
            <input
              id="search"
              type="search"
              className="field mt-0 pl-10"
              placeholder="Search by name, for example squat"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
        <div className="md:w-60">
          <label htmlFor="sort" className="field-label">Sort by</label>
          <select id="sort" className="field" value={sort} onChange={(event) => setSort(event.target.value)}>
            {Object.entries(SORTS).map(([value, { label }]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
        <aside className="card pb-2 md:pb-4 lg:w-68 lg:shrink-0" aria-labelledby="filters-title">
          <div className="flex items-center justify-between gap-2 pb-2">
            <h2 id="filters-title" className="text-lg font-semibold">Filters</h2>
            <button type="button" className="link text-sm" onClick={clearFilters} disabled={!filtersActive}>
              Clear all
            </button>
          </div>
          <FilterGroup title="Muscle group" options={MUSCLES} selected={muscles} onToggle={(v) => setMuscles((p) => toggle(p, v))} defaultOpen />
          <FilterGroup title="Equipment" options={EQUIPMENT} selected={equipment} onToggle={(v) => setEquipment((p) => toggle(p, v))} />
          <FilterGroup
            title="Difficulty"
            options={DIFFICULTIES.map(capitalize)}
            selected={difficulties.map(capitalize)}
            onToggle={(v) => setDifficulties((p) => toggle(p, v.toLowerCase()))}
          />
        </aside>

        <section className="min-w-0 flex-1" aria-labelledby="results-title">
          <h2 id="results-title" className="sr-only">Results</h2>
          <p className="text-sm text-ink-muted" role="status">
            Showing {visible.length} of {exercises.length} exercises
          </p>
          {visible.length === 0 ? (
            <div className="card mt-4 flex flex-col items-start gap-3">
              <p className="font-semibold">No exercises match your search.</p>
              <p className="text-ink-muted">Try a different name or clear the filters.</p>
              <Button variant="secondary" onClick={clearFilters}>Clear search and filters</Button>
            </div>
          ) : (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
              {visible.map((exercise) => (
                <li key={exercise.id}>
                  <ExerciseCard exercise={exercise} onEdit={setFormTarget} onDelete={setDeleteTarget} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <Modal
        open={formTarget !== null}
        onClose={() => setFormTarget(null)}
        title={formTarget === "new" ? "Add an exercise" : "Edit exercise"}
      >
        {formTarget !== null && (
          <ExerciseForm
            key={formTarget === "new" ? "new" : formTarget.id}
            initial={formTarget === "new" ? null : formTarget}
            existingNames={exercises.filter((e) => formTarget === "new" || e.id !== formTarget.id).map((e) => e.name)}
            onSubmit={saveExercise}
            onCancel={() => setFormTarget(null)}
          />
        )}
      </Modal>

      <Modal open={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="Delete this exercise?">
        <p className="mt-2 text-ink-muted">
          {deleteTarget?.name} will be removed from the library. This cannot be undone.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)} data-autofocus>Keep it</Button>
          <Button variant="danger" icon="trash" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </>
  );
}
