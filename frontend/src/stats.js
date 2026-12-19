import { dateKey, daysAgo } from "./utils";

const WEEKDAY_IDS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function weeklyMinutes(workouts) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = daysAgo(6 - i);
    const key = dateKey(date);
    const value = workouts.filter((w) => w.date === key).reduce((sum, w) => sum + w.duration_min, 0);
    return {
      key,
      label: WEEKDAY_NAMES[date.getDay()].slice(0, 3),
      fullLabel: WEEKDAY_NAMES[date.getDay()],
      value,
    };
  });
}

export function streakDays(workouts) {
  const days = new Set(workouts.map((w) => w.date));
  let offset = days.has(dateKey(daysAgo(0))) ? 0 : 1;
  let streak = 0;
  while (days.has(dateKey(daysAgo(offset)))) {
    streak += 1;
    offset += 1;
  }
  return streak;
}

export function muscleShares(workouts, exercises) {
  const muscleById = Object.fromEntries(exercises.map((e) => [e.id, e.muscle]));
  const counts = {};
  let total = 0;
  for (const workout of workouts) {
    const muscles = workout.muscleGroup
      ? [workout.muscleGroup]
      : workout.exercises.map((id) => muscleById[id]).filter(Boolean);
    for (const muscle of muscles) {
      counts[muscle] = (counts[muscle] ?? 0) + 1;
      total += 1;
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({ label, percent: Math.round((count / total) * 100) }));
}

export function nextRoutine(routines) {
  if (routines.length === 0) return null;
  for (let offset = 0; offset < 7; offset += 1) {
    const date = daysAgo(-offset);
    const id = WEEKDAY_IDS[date.getDay()];
    const found = routines.find((routine) => routine.days.includes(id));
    if (found) return { routine: found, date };
  }
  return { routine: routines[0], date: null };
}

export function routineMinutes(routine) {
  const seconds = routine.exercises.reduce(
    (sum, item) => sum + item.sets * 45 + Math.max(0, item.sets - 1) * item.rest,
    0
  );
  return Math.max(1, Math.round(seconds / 60));
}
