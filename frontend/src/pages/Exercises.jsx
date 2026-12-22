import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import useDebounce from "../hooks/useDebounce";
import AddToRoutineForm from "../components/AddToRoutineForm";
import Button from "../components/Button";
import ExerciseCard from "../components/ExerciseCard";
import ExerciseForm from "../components/ExerciseForm";
import FilterGroup from "../components/FilterGroup";
import Icon from "../components/Icon";
import Modal from "../components/Modal";
import { useLibrary } from "../context/Library";
import { DIFFICULTIES, EQUIPMENT, MUSCLES, capitalize, slugify } from "../utils";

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

function toggle(filter, value) {
  const list = filter ? filter.split(",") : [];
  if (list.includes(value)) return list.filter(item => item !== value).join(",");
  return [...list, value].join(",");
}

export default function Exercises() {
  const { exercises, change, saving, routines, addToRoutine } = useLibrary();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const pendingCreate = useRef(null);
  // A later navigation or search takes priority over a pending save.
  useEffect(() => () => { pendingCreate.current = null; }, [location]);
  const query = params.get("q") || "";
  const search = useDebounce(query);
  const sort = Object.hasOwn(SORTS, params.get("sort")) ? params.get("sort") : "name-asc";
  const muscles = params.get("muscle") || "";
  const equipment = params.get("equipment") || "";
  const difficulties = params.get("difficulty") || "";
  const [quick, setQuick] = useState(null);
  const openQuick = useCallback(exercise => setQuick(exercise), []);
  const [formTarget, setFormTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    function focusSearch(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !document.querySelector('[role="dialog"]')) {
        event.preventDefault();
        document.getElementById("search").select();
      }
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (key !== "page") next.delete("page");
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === "q" });
  }

  const visible = useMemo(() => {
    const text = search.trim().toLowerCase();
    return exercises
      .filter((exercise) => !text || exercise.name.toLowerCase().includes(text))
      .filter((exercise) => !muscles || muscles.split(",").includes(exercise.muscle))
      .filter((exercise) => !equipment || equipment.split(",").includes(exercise.equipment))
      .filter((exercise) => !difficulties || difficulties.split(",").includes(exercise.difficulty))
      .sort(SORTS[sort].compare);
  }, [exercises, search, sort, muscles, equipment, difficulties]);
  const pages = Math.ceil(visible.length / 6);
  const rawPage = params.get("page");
  const requested = /^\d+$/.test(rawPage ?? "") ? Number(rawPage) : 1;
  const page = Math.max(1, Math.min(pages, requested));

  useEffect(() => {
    // Wait for the actual results, including any rollback, before correcting the URL.
    if (saving || query !== search || rawPage === null) return;
    if (rawPage === String(page) && params.getAll("page").length === 1) return;
    const next = new URLSearchParams(params);
    if (page === 1) next.delete("page");
    else next.set("page", page);
    setParams(next, { replace: true });
  }, [saving, query, search, rawPage, page, params, setParams]);

  const filtersActive = muscles.length + equipment.length + difficulties.length > 0 || query !== "";

  function clearFilters() {
    setParams({});
  }

  async function saveExercise(values) {
    setFormTarget(null);
    if (formTarget === "new") {
      const taken = new Set(exercises.map((exercise) => exercise.id));
      const base = slugify(values.name) || "exercise";
      let id = base;
      for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`;
      pendingCreate.current = id;
      const saved = await change("POST", { id, ...values, steps: [], safety: [], primaryMuscles: [values.muscle],
        secondaryMuscles: [], typicalSets: "3 x 10", custom: true });
      if (saved && pendingCreate.current === id) setParams({ q: values.name });
      pendingCreate.current = null;
    } else {
      change("PUT", { ...formTarget, ...values, primaryMuscles: values.muscle === formTarget.muscle ? formTarget.primaryMuscles : [values.muscle] });
    }
  }

  function confirmDelete() {
    change("DELETE", deleteTarget);
    setDeleteTarget(null);
  }

  const inUse = routines.some(r => r.exercises.some(item => item.exerciseId === deleteTarget?.id));

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <h1 className="page-title">Exercise library</h1>
          <p className="mt-1 text-ink-muted">
            {exercises.length} exercises with steps, target muscles and safety tips.
          </p>
        </div>
        <Button icon="plus" disabled={saving} onClick={() => setFormTarget("new")}>Add exercise</Button>
      </div>

      <div role="search" className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <label htmlFor="search" className="field-label">Search exercises <span className="text-ink-muted">(Ctrl/⌘ K)</span></label>
          <div className="relative mt-2">
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-muted" />
            <input
              id="search"
              type="search"
              className="field mt-0 pl-10"
              placeholder="Search by name, for example squat"
              value={query}
              onChange={(event) => update("q", event.target.value)}
            />
          </div>
        </div>
        <div className="md:w-60">
          <label htmlFor="sort" className="field-label">Sort by</label>
          <select id="sort" className="field" value={sort} onChange={(event) => update("sort", event.target.value)}>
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
          <FilterGroup title="Muscle group" options={MUSCLES} selected={muscles.split(",")} onToggle={(v) => update("muscle", toggle(muscles, v))} defaultOpen />
          <FilterGroup title="Equipment" options={EQUIPMENT} selected={equipment.split(",")} onToggle={(v) => update("equipment", toggle(equipment, v))} />
          <FilterGroup
            title="Difficulty"
            options={DIFFICULTIES.map(capitalize)}
            selected={difficulties.split(",").map(capitalize)}
            onToggle={(v) => update("difficulty", toggle(difficulties, v.toLowerCase()))}
          />
        </aside>

        <section className="min-w-0 flex-1" aria-labelledby="results-title">
          <h2 id="results-title" className="sr-only">Results</h2>
          <p className="text-sm text-ink-muted" role="status">
            {visible.length} matching exercises · Page {page} of {pages || 1}
          </p>
          {visible.length === 0 ? (
            <div className="card mt-4 flex flex-col items-start gap-3">
              <p className="font-semibold">No exercises match your search.</p>
              <p className="text-ink-muted">Try a different name or clear the filters.</p>
              <Button variant="secondary" onClick={clearFilters}>Clear search and filters</Button>
            </div>
          ) : (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
              {visible.slice((page - 1) * 6, page * 6).map((exercise) => (
                <li key={exercise.id}>
                  <ExerciseCard exercise={exercise} search={location.search} onEdit={setFormTarget} onDelete={setDeleteTarget} onQuick={openQuick} saving={saving} />
                </li>
              ))}
            </ul>
          )}
          {pages > 1 && <nav aria-label="Exercise pages" className="mt-4 flex justify-between">
            <Button variant="secondary" disabled={page === 1} onClick={() => update("page", page - 1)}>Previous</Button>
            <Button variant="secondary" disabled={page === pages} onClick={() => update("page", page + 1)}>Next</Button>
          </nav>}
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

      <Modal open={!!quick} onClose={() => setQuick(null)} title={`Add ${quick?.name} to a routine`}>
        <AddToRoutineForm routines={routines} onSubmit={values => { addToRoutine(quick.id, values); setQuick(null); }} onCancel={() => setQuick(null)} />
      </Modal>
      <Modal open={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="Delete this exercise?">
        <p className="mt-2 text-ink-muted">
          {inUse ? "This exercise is in a saved routine. Remove the routine first." : `${deleteTarget?.name} will be removed from the library. This cannot be undone.`}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)} data-autofocus>Keep it</Button>
          <Button variant="danger" icon="trash" disabled={saving || inUse} onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </>
  );
}
