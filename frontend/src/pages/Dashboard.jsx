import { useState } from "react";
import Button from "../components/Button";
import BarChart from "../components/BarChart";
import DataTable from "../components/DataTable";
import DonutChart from "../components/DonutChart";
import LogWorkoutForm from "../components/LogWorkoutForm";
import Modal from "../components/Modal";
import StatCard from "../components/StatCard";
import useLocalStorage from "../hooks/useLocalStorage";
import exercisesSeed from "../data/exercises.json";
import routinesSeed from "../data/routines.json";
import { muscleShares, nextRoutine, routineMinutes, streakDays, weeklyMinutes } from "../stats";
import { DEFAULT_PROFILE, KEYS, downloadFile, parseDateKey, seedWorkouts } from "../utils";

const fullDate = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortDate = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });
const dayOnly = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

function toCsv(rows) {
  const header = "date,routine,duration_min,est_calories_kcal";
  const lines = rows.map((w) => [w.date, `"${w.routine.replace(/"/g, '""')}"`, w.duration_min, w.est_calories_kcal].join(","));
  return [header, ...lines].join("\n");
}

export default function Dashboard() {
  const [workouts, setWorkouts] = useLocalStorage(KEYS.workouts, seedWorkouts);
  const [exercises] = useLocalStorage(KEYS.exercises, exercisesSeed);
  const [routines] = useLocalStorage(KEYS.routines, routinesSeed);
  const [profile] = useLocalStorage(KEYS.profile, DEFAULT_PROFILE);
  const [logOpen, setLogOpen] = useState(false);

  const today = new Date();
  const week = weeklyMinutes(workouts);
  const weekTotal = week.reduce((sum, day) => sum + day.value, 0);
  const weekCount = workouts.filter((w) => week.some((day) => day.key === w.date)).length;
  const calories = workouts.reduce((sum, w) => sum + w.est_calories_kcal, 0);
  const streak = streakDays(workouts);
  const shares = muscleShares(workouts, exercises);
  const recent = [...workouts].reverse().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const next = nextRoutine(routines);
  const byId = Object.fromEntries(exercises.map((e) => [e.id, e]));
  const firstName = profile.name.split(/\s+/)[0];

  const nextSets = next ? next.routine.exercises.reduce((sum, item) => sum + item.sets, 0) : 0;

  function saveWorkout(workout) {
    setWorkouts((previous) => [...previous, workout]);
    setLogOpen(false);
  }

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <h1 className="page-title">Welcome back, {firstName}</h1>
          <p className="mt-1 text-ink-muted">
            <time dateTime={today.toISOString().slice(0, 10)}>{fullDate.format(today)}</time>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" icon="plus" onClick={() => setLogOpen(true)}>Log workout</Button>
          <Button to="/workout" icon="play">Start workout</Button>
        </div>
      </div>

      <section aria-labelledby="summary-title">
        <h2 id="summary-title" className="sr-only">Summary</h2>
        <dl className="grid gap-4 md:grid-cols-3 md:gap-6">
          <StatCard label="Total workouts" value={workouts.length} note={`${weekCount} this week`} icon="check" />
          <StatCard
            label="Active streak"
            value={`${streak} ${streak === 1 ? "day" : "days"}`}
            note="Consecutive days with a workout"
            icon="zap"
            tone="accent"
          />
          <StatCard
            label="Calories burned"
            value={`${calories.toLocaleString("en-US")} kcal`}
            note="Estimated, all time"
            icon="flame"
            tone="accent"
          />
        </dl>
      </section>

      <div className="flex flex-col gap-4 xl:flex-row xl:gap-6">
        <figure className="card flex min-w-0 flex-1 flex-col gap-5">
          <figcaption>
            <h2 className="section-title">Workout minutes</h2>
            <p className="mt-1 text-sm text-ink-muted">Last 7 days · {weekTotal} minutes in total</p>
          </figcaption>
          <BarChart data={week} />
          <DataTable
            caption="Workout minutes per day, last 7 days"
            headings={["Day", "Minutes"]}
            rows={week.map((day) => [day.fullLabel, day.value])}
          />
        </figure>
        <figure className="card flex flex-col gap-5 xl:w-105 xl:shrink-0">
          <figcaption>
            <h2 className="section-title">Muscle groups</h2>
            <p className="mt-1 text-sm text-ink-muted">Counts each exercise and the primary group of each manual log.</p>
          </figcaption>
          <DonutChart slices={shares} />
          <DataTable
            caption="Share of logged activity by muscle group"
            headings={["Muscle group", "Share"]}
            rows={shares.map((slice) => [slice.label, `${slice.percent}%`])}
          />
        </figure>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
        <section className="card flex flex-col items-start gap-4 xl:w-95 xl:shrink-0" aria-labelledby="next-title">
          <span className="badge badge-primary">Up next</span>
          {next ? (
            <>
              <div>
                <h2 id="next-title" className="section-title">{next.routine.name}</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {next.date && <>{dayOnly.format(next.date)} · </>}
                  {next.routine.exercises.length} exercises · {nextSets} sets · about {routineMinutes(next.routine)} min
                </p>
              </div>
              <ol className="flex w-full flex-col gap-2">
                {next.routine.exercises.map((item, index) => (
                  <li key={`${item.exerciseId}-${index}`} className="flex items-center gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-muted text-sm font-medium text-ink-muted" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="flex-1">{byId[item.exerciseId]?.name ?? "Unknown exercise"}</span>
                    <span className="text-sm font-medium text-ink-muted">{item.sets} × {item.reps}</span>
                  </li>
                ))}
              </ol>
              <Button to={`/workout?routine=${next.routine.id}`} variant="secondary" icon="play" className="w-full">
                Start now
              </Button>
            </>
          ) : (
            <>
              <h2 id="next-title" className="section-title">No routine yet</h2>
              <p className="text-sm text-ink-muted">Create a routine and it will show up here.</p>
              <Button to="/routines/new" variant="secondary" className="w-full">Create a routine</Button>
            </>
          )}
        </section>

        <section className="card grid min-w-0 flex-1 gap-4 md:grid-cols-[1fr_auto] md:items-center md:gap-5" aria-labelledby="recent-title">
          <h2 id="recent-title" className="section-title">Recent workouts</h2>
          {recent.length === 0 ? (
            <p className="text-ink-muted md:col-span-2">Log or finish a workout and it will appear here.</p>
          ) : (
            <>
              <div className="hidden overflow-x-auto rounded-xl border border-line md:col-span-2 md:block">
                <table className="w-full text-left">
                  <caption className="sr-only">Your last five workouts</caption>
                  <thead className="bg-surface-muted text-sm text-ink-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">Date</th>
                      <th scope="col" className="px-4 py-3 font-medium">Routine</th>
                      <th scope="col" className="px-4 py-3 font-medium">Duration</th>
                      <th scope="col" className="px-4 py-3 font-medium">Est. calories</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {recent.map((w) => (
                      <tr key={w.id}>
                        <td className="px-4 py-3.5"><time dateTime={w.date}>{shortDate.format(parseDateKey(w.date))}</time></td>
                        <td className="px-4 py-3.5 font-medium">{w.routine}</td>
                        <td className="px-4 py-3.5">{w.duration_min} min</td>
                        <td className="px-4 py-3.5">{w.est_calories_kcal} kcal</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="divide-y divide-line md:hidden">
                {recent.map((w) => (
                  <li key={w.id} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-medium">{w.routine}</p>
                      <p className="text-sm text-ink-muted"><time dateTime={w.date}>{shortDate.format(parseDateKey(w.date))}</time></p>
                    </div>
                    <div className="text-right">
                      <p>{w.duration_min} min</p>
                      <p className="text-sm text-ink-muted">{w.est_calories_kcal} kcal</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="grid grid-cols-2 gap-3 md:col-start-2 md:row-start-1 md:flex">
            <Button
              variant="secondary"
              icon="download"
              disabled={workouts.length === 0}
              onClick={() => downloadFile("recent-workouts.csv", toCsv(recent), "text/csv")}
            >
              Export CSV
            </Button>
            <Button
              variant="secondary"
              icon="download"
              disabled={workouts.length === 0}
              onClick={() => downloadFile("recent-workouts.json", JSON.stringify(recent, null, 2), "application/json")}
            >
              Export JSON
            </Button>
          </div>
        </section>
      </div>
      <Modal open={logOpen} onClose={() => setLogOpen(false)} title="Log a workout">
        <LogWorkoutForm onSave={saveWorkout} onCancel={() => setLogOpen(false)} />
      </Modal>
    </>
  );
}
