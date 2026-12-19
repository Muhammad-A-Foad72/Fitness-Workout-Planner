import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import ExerciseProgressList from "../components/ExerciseProgressList";
import Icon from "../components/Icon";
import StickyBar from "../components/StickyBar";
import useLocalStorage from "../hooks/useLocalStorage";
import { useLibrary } from "../context/Library";
import { EQUIPMENT_ICON, KEYS, dateKey, formatClock, seedWorkouts } from "../utils";

const CALORIES_PER_MINUTE = 8;

function buildItems(routine, byId) {
  return routine.exercises.map((item, index) => ({
    key: `${item.exerciseId}-${index}`,
    exerciseId: item.exerciseId,
    name: byId[item.exerciseId]?.name ?? "Unknown exercise",
    equipment: byId[item.exerciseId]?.equipment,
    reps: item.reps,
    rest: item.rest,
    sets: Array.from({ length: item.sets }, () => false),
  }));
}

function Session({ routine, byId }) {
  const { notify } = useLibrary();
  const navigate = useNavigate();
  const [, setWorkouts] = useLocalStorage(KEYS.workouts, seedWorkouts);
  const [items, setItems] = useState(() => buildItems(routine, byId));
  const [current, setCurrent] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [rest, setRest] = useState({ left: 0, total: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((value) => value + 1);
      setRest((value) => (value.left > 0 ? { ...value, left: value.left - 1 } : value));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const item = items[current];
  const next = items[current + 1];
  const totalSets = items.reduce((sum, row) => sum + row.sets.length, 0);
  const doneSets = items.reduce((sum, row) => sum + row.sets.filter(Boolean).length, 0);
  const firstOpen = item.sets.indexOf(false);

  function toggleSet(setIndex) {
    const turningOn = !item.sets[setIndex];
    setItems((prev) =>
      prev.map((row, index) =>
        index === current ? { ...row, sets: row.sets.map((done, i) => (i === setIndex ? !done : done)) } : row
      )
    );
    if (turningOn) {
      setRest({ left: item.rest, total: item.rest });
      const willBeDone = item.sets.filter(Boolean).length + 1 === item.sets.length;
      if (willBeDone && next) setCurrent(current + 1);
    }
  }

  function addSet() {
    setItems((prev) => prev.map((row, index) => (index === current ? { ...row, sets: [...row.sets, false] } : row)));
  }

  function adjustRest(delta) {
    setRest((value) => {
      const left = Math.max(0, value.left + delta);
      return { left, total: Math.max(value.total, left) };
    });
  }

  function finish() {
    if (!doneSets) return notify("Complete at least one set first.", true);
    const minutes = Math.max(1, Math.round(elapsed / 60));
    setWorkouts((prev) => [
      ...prev,
      {
        id: `w-${Date.now()}`,
        date: dateKey(new Date()),
        routine: routine.name,
        duration_min: minutes,
        est_calories_kcal: minutes * CALORIES_PER_MINUTE,
        exercises: items.filter(row => row.sets.some(Boolean)).map((row) => row.exerciseId),
      },
    ]);
    notify("Workout completed");
    navigate("/dashboard");
  }

  return (
    <>
      <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
        <div className="flex flex-col items-start gap-2">
          <span className="badge badge-primary">In progress</span>
          <h1 className="page-title">{routine.name}</h1>
          <p className="text-ink-muted">
            Elapsed <time>{formatClock(elapsed)}</time> · exercise {current + 1} of {items.length}
          </p>
        </div>
        <Button icon="check" className="hidden h-12 xl:inline-flex" onClick={finish}>Finish workout</Button>
      </div>

      <div className="card px-6 py-4">
        <div className="flex items-center justify-between gap-3 text-sm font-medium">
          <label htmlFor="progress" className="text-ink-muted">Progress</label>
          <span>{doneSets} of {totalSets} sets done</span>
        </div>
        <progress id="progress" className="progress mt-3" max={totalSets} value={doneSets}>
          {doneSets} of {totalSets} sets
        </progress>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
        <div className="@container flex min-w-0 flex-1 flex-col gap-4 xl:gap-6">
          <section className="card" aria-labelledby="current-title">
            <p className="text-sm font-medium text-ink-muted">Exercise {current + 1} of {items.length}</p>
            <h2 id="current-title" className="section-title mt-1">{item.name}</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Target: {item.sets.length} sets × {item.reps} reps · rest {item.rest} s
            </p>
            <fieldset className="mt-4 flex flex-col gap-4">
              <legend className="sr-only">Sets of {item.name}</legend>
              {item.sets.map((done, index) => {
                const isNow = !done && index === firstOpen;
                return (
                  <label
                    key={index}
                    className={`flex min-h-16 items-center gap-4 rounded-xl px-4 ${
                      isNow ? "border-2 border-primary bg-primary-soft" : "border border-line bg-surface"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className={`size-7 shrink-0 ${done ? "accent-success" : "accent-primary"}`}
                      checked={done}
                      onChange={() => toggleSet(index)}
                    />
                    <span className="font-semibold">Set {index + 1}</span>
                    <span className="flex-1">{item.reps} reps</span>
                    <span className={`text-sm font-medium ${done ? "text-success" : isNow ? "text-primary" : "text-ink-muted"}`}>
                      {done ? "Done" : isNow ? "Now" : "Up next"}
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <Button variant="ghost" icon="plus" className="mt-4" onClick={addSet}>Add a set</Button>
          </section>

          <div className="grid gap-4 @2xl:grid-cols-2 @2xl:items-start @2xl:gap-6">
            <section className="card" aria-labelledby="timer-title">
              <h2 id="timer-title" className="text-lg font-semibold">Rest timer</h2>
              <p className="mt-3 font-display text-5xl/14 font-semibold tabular-nums dark:glow-energy">
                <time>{formatClock(rest.left)}</time>
              </p>
              <p className="mt-3 text-sm text-ink-muted" role="status">
                {rest.total > 0 ? `of ${formatClock(rest.total)} · ` : ""}
                {rest.left > 0 ? "counting down" : "counts down after you tick a set"}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <Button variant="secondary" className="h-12 px-2" onClick={() => adjustRest(-15)}>−15 s</Button>
                <Button variant="secondary" className="h-12 px-2" onClick={() => adjustRest(15)}>+15 s</Button>
                <Button variant="ghost" className="h-12 px-2" onClick={() => setRest({ left: 0, total: 0 })}>Skip rest</Button>
              </div>
            </section>
            <section className="card" aria-labelledby="next-title">
              <h2 id="next-title" className="text-sm font-medium text-ink-muted">Next up</h2>
              {next ? (
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                    <Icon name={EQUIPMENT_ICON[next.equipment] ?? "mat"} />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold">{next.name}</p>
                    <p className="text-sm text-ink-muted">{next.sets.length} sets × {next.reps} reps · rest {next.rest} s</p>
                  </div>
                </div>
              ) : (
                <p className="mt-3 font-medium">This is the last exercise. Finish strong.</p>
              )}
            </section>
          </div>
        </div>

        <aside className="card hidden xl:block xl:w-80 xl:shrink-0" aria-labelledby="all-title">
          <h2 id="all-title" className="text-lg font-semibold">All exercises</h2>
          <div className="mt-2">
            <ExerciseProgressList items={items} current={current} onSelect={setCurrent} />
          </div>
        </aside>
      </div>

      <details className="card group p-0 md:p-0 xl:hidden">
        <summary className="flex min-h-12 items-center justify-between gap-2 px-4 font-semibold">
          All exercises ({items.length})
          <Icon name="chevron-down" className="size-5 text-ink-muted group-open:rotate-180" />
        </summary>
        <div className="px-2 pb-3">
          <ExerciseProgressList items={items} current={current} onSelect={setCurrent} />
        </div>
      </details>

      <StickyBar>
        <Button icon="check" className="h-13 w-full" onClick={finish}>Finish workout</Button>
      </StickyBar>
    </>
  );
}

export default function Workout() {
  const { exercises, routines } = useLibrary();
  const [params, setParams] = useSearchParams();

  const usable = routines.filter((routine) => routine.exercises.length > 0);
  const routine = usable.find((r) => r.id === params.get("routine")) ?? usable[0];
  const byId = Object.fromEntries(exercises.map((exercise) => [exercise.id, exercise]));

  if (!routine) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h1 className="page-title">Workout</h1>
        <p className="text-ink-muted">You need a routine with at least one exercise before you can start a workout.</p>
        <Button to="/routines/new">Create a routine</Button>
      </div>
    );
  }

  return (
    <>
      {usable.length > 1 && (
        <div className="max-w-sm">
          <label htmlFor="routine-pick" className="field-label">Routine</label>
          <select
            id="routine-pick"
            className="field"
            value={routine.id}
            onChange={(event) => setParams({ routine: event.target.value })}
          >
            {usable.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>
      )}
      <Session key={routine.id} routine={routine} byId={byId} />
    </>
  );
}
