import workoutsSeed from "../../backend/data/workouts.json";

export const KEYS = {
  theme: "repwise.theme",
  auth: "repwise.auth",
  profile: "repwise.profile",
  exercises: "repwise.exercises",
  routines: "repwise.routines",
  workouts: "repwise.workouts",
};

export const MUSCLES = ["Chest", "Back", "Legs", "Shoulders", "Arms", "Core", "Cardio"];
export const EQUIPMENT = ["Bodyweight", "Dumbbell", "Barbell", "Kettlebell", "Cable machine", "Pull-up bar", "Jump rope"];
export const DIFFICULTIES = ["beginner", "intermediate", "advanced"];

export const EQUIPMENT_ICON = {
  Bodyweight: "mat",
  Dumbbell: "dumbbell",
  Barbell: "barbell",
  Kettlebell: "kettlebell",
  "Cable machine": "cable",
  "Pull-up bar": "pullup-bar",
  "Jump rope": "jump-rope",
};

export const DAYS = [
  { id: "sat", label: "Sat" },
  { id: "sun", label: "Sun" },
  { id: "mon", label: "Mon" },
  { id: "tue", label: "Tue" },
  { id: "wed", label: "Wed" },
  { id: "thu", label: "Thu" },
  { id: "fri", label: "Fri" },
];

export const DEFAULT_PROFILE = {
  name: "Nour Adel",
  email: "nour.adel@example.com",
  height: "168",
  weight: "62",
  goal: "Build strength",
  weekly: "4",
  units: "kg",
  reminders: true,
  summary: true,
  streak: false,
};

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "?";

const pad = (n) => String(n).padStart(2, "0");

export function dateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function daysAgo(n) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - n);
  return date;
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}

export function seedWorkouts() {
  return workoutsSeed.map(({ daysAgo: ago, ...workout }) => ({
    ...workout,
    date: dateKey(daysAgo(ago)),
  }));
}

export function downloadFile(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
