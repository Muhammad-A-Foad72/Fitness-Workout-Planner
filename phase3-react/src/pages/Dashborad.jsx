import { useState, useEffect } from "react";
import { Link, NavLink, Navigate, useNavigate } from "react-router-dom";
const days = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const groups = ["Legs", "Chest", "Back", "Cardio", "Core"];
const initialWorkouts = [
  { id: 1, day: 6, date: "Fri 23 Oct", routine: "Upper Body Strength", minutes: 40, calories: 300, group: "Chest" },
  { id: 2, day: 4, date: "Wed 21 Oct", routine: "Legs & Core", minutes: 50, calories: 410, group: "Legs" },
  { id: 3, day: 3, date: "Tue 20 Oct", routine: "Cardio Intervals", minutes: 30, calories: 320, group: "Cardio" },
  { id: 4, day: 2, date: "Mon 19 Oct", routine: "Upper Body Strength", minutes: 60, calories: 430, group: "Back" },
  { id: 5, day: 0, date: "Sat 17 Oct", routine: "Full Body Basics", minutes: 45, calories: 360, group: "Core" },
];
const links = [["/dashboard", "Dashboard"], ["/exercises", "Exercises"], ["/routine-builder", "Routines"], ["/workout", "Workout"], ["/profile", "Profile & Settings"]];
const exercises = [["Dumbbell Bench Press", "4 × 10"], ["Bent-Over Row", "4 × 10"], ["Overhead Press", "3 × 8"], ["Push-Up", "3 × 12"]];
function StatCard({ title, value, note }) {
  return <div className="card flex flex-col gap-3"><dt className="text-sm font-medium text-ink-muted">{title}</dt><dd className="font-display text-3xl font-semibold tabular-nums">{value}</dd><dd className="text-sm text-ink-muted">{note}</dd></div>;
}
function Sidebar({ user, onLogout, onClose }) {
  return <>
    <Link to="/dashboard" className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-primary font-display font-bold text-on-primary">R</span><span className="font-display text-xl font-bold">RepWise</span></Link>
    <nav aria-label="Main"><ul className="flex flex-col gap-1">{links.map(([path, label]) => <li key={path}><NavLink to={path} onClick={onClose} className="nav-link" end>{label}</NavLink></li>)}</ul></nav>
    <div className="mt-auto"><p className="font-medium">{user.name || user.email}</p><p className="text-sm text-ink-muted">Goal: build strength</p><button className="btn btn-secondary mt-4 w-full" onClick={onLogout}>Log out</button></div>
  </>;
}
export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("repwiseUser") || sessionStorage.getItem("repwiseUser") || "null");
  const storageKey = `repwiseWorkouts:${user?.email || "guest"}`;
  const [workouts, setWorkouts] = useState(() => JSON.parse(localStorage.getItem(storageKey) || "null") || initialWorkouts);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [routine, setRoutine] = useState("");
  const [minutes, setMinutes] = useState("");
  const [calories, setCalories] = useState("");
  const [group, setGroup] = useState("Legs");
  useEffect(() => { document.title = "Dashboard | RepWise"; }, []);
  useEffect(() => { if (user?.isLoggedIn) localStorage.setItem(storageKey, JSON.stringify(workouts)); }, [workouts, storageKey, user?.isLoggedIn]);
  if (!user?.isLoggedIn) return <Navigate to="/login" replace />;
  const daily = days.map((day, i) => ({ day, minutes: workouts.filter(w => w.day === i).reduce((sum, w) => sum + w.minutes, 0) }));
  const totalMinutes = daily.reduce((sum, d) => sum + d.minutes, 0);
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
  const activeDays = daily.filter(d => d.minutes > 0).length;
  const maxMinutes = Math.max(1, ...daily.map(d => d.minutes));
  const shares = groups.map(name => ({ name, count: workouts.filter(w => w.group === name).length }));
  let offset = 0;
  const gradient = shares.map(({ name, count }) => {
    const start = offset;
    offset += workouts.length ? count / workouts.length * 100 : 0;
    return `var(--color-chart-${name.toLowerCase()}) ${start}% ${offset}%`;
  }).join(", ");
  function logout() {
    localStorage.removeItem("repwiseUser");
    sessionStorage.removeItem("repwiseUser");
    navigate("/login", { replace: true });
  }
  function addWorkout(e) {
    e.preventDefault();
    if (!routine.trim() || Number(minutes) <= 0 || calories === "" || Number(calories) < 0) return;
    const now = new Date();
    setWorkouts(old => [{ id: Date.now(), day: (now.getDay() + 1) % 7, date: now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }), routine: routine.trim(), minutes: Number(minutes), calories: Number(calories), group }, ...old]);
    setRoutine(""); setMinutes(""); setCalories(""); setShowForm(false);
  }
  function exportData(format) {
    const quote = value => '"' + String(value).replaceAll('"', '""') + '"';
    const content = format === "json" ? JSON.stringify(workouts, null, 2) : ["Date,Routine,Minutes,Calories,Group", ...workouts.map(w => [w.date, w.routine, w.minutes, w.calories, w.group].map(quote).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: format === "json" ? "application/json" : "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = `recent-workouts.${format}`; a.click(); URL.revokeObjectURL(url);
  }
  return <>
    <a href="#main" className="skip-link">Skip to main content</a>
    <div className="lg:flex">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r border-line bg-surface px-4 py-6 lg:flex"><Sidebar user={user} onLogout={logout} /></aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-surface px-4 lg:hidden"><button className="icon-btn" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button><Link to="/dashboard" className="font-display text-xl font-bold">RepWise</Link></header>
        {menuOpen && <aside className="flex flex-col gap-6 bg-surface p-4 lg:hidden"><Sidebar user={user} onLogout={logout} onClose={() => setMenuOpen(false)} /></aside>}
        <main id="main" className="mx-auto flex w-full max-w-page flex-col gap-4 px-4 py-4 sm:px-6 lg:gap-6 lg:px-8 lg:py-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><h1 className="page-title">Welcome back, {(user.name || user.email).split(" ")[0]}</h1><p className="mt-1 text-ink-muted">{new Date().toLocaleDateString("en-GB", {weekday:"long", day:"numeric", month:"long", year:"numeric"})}</p></div><Link to="/workout" className="btn btn-primary">Start workout</Link></div>
          <dl className="grid gap-4 md:grid-cols-3 md:gap-6"><StatCard title="Total workouts" value={workouts.length} note="Logged demo workouts"/><StatCard title="Active days" value={`${activeDays} days`} note="Days with logged workouts"/><StatCard title="Calories burned" value={`${totalCalories.toLocaleString()} kcal`} note="Estimated, logged workouts"/></dl>
          <div className="flex flex-col gap-4 xl:flex-row xl:gap-6">
            <figure className="card flex min-w-0 flex-1 flex-col gap-5"><figcaption><h2 className="section-title">Workout minutes</h2><p className="text-sm text-ink-muted">Demo totals by weekday · {totalMinutes} minutes in total</p></figcaption><div className="grid grid-cols-7 gap-2" aria-hidden="true">{daily.map(d => <div key={d.day} className="flex flex-col items-center gap-2"><div className="flex h-40 w-full flex-col items-center justify-end gap-1"><span className="text-xs">{d.minutes}</span><span className="w-5 shrink-0 rounded-t-md bg-primary md:w-10" style={{height: `${Math.max(1, d.minutes / maxMinutes * 85)}%`}} /></div><span className="text-sm text-ink-muted">{d.day.slice(0,3)}</span></div>)}</div><details><summary className="text-sm text-primary underline">Show the numbers as a table</summary><table className="mt-3 w-full text-left text-sm"><thead><tr><th>Day</th><th className="text-right">Minutes</th></tr></thead><tbody>{daily.map(d => <tr key={d.day} className="border-b border-line"><td className="py-2">{d.day}</td><td className="text-right">{d.minutes}</td></tr>)}</tbody></table></details></figure>
            <figure className="card flex flex-col gap-5 xl:w-105 xl:shrink-0"><figcaption><h2 className="section-title">Muscle groups</h2><p className="text-sm text-ink-muted">Share of logged workouts by main group</p></figcaption><div className="flex flex-col items-center gap-6 sm:flex-row"><div className="relative size-40 shrink-0 rounded-full" style={{background: workouts.length ? `conic-gradient(${gradient})` : "var(--color-line)"}} aria-hidden="true"><div className="absolute inset-1/5 rounded-full bg-surface"/></div><ul className="flex w-full flex-col gap-3">{shares.map(s => <li key={s.name} className="flex items-center gap-3"><span className="size-3 rounded-sm" style={{background:`var(--color-chart-${s.name.toLowerCase()})`}}/><span className="flex-1">{s.name}</span><span>{workouts.length ? Math.round(s.count/workouts.length*100) : 0}%</span></li>)}</ul></div></figure>
          </div>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6"><section className="card flex flex-col items-start gap-4 xl:w-95 xl:shrink-0"><span className="badge badge-primary">Up next</span><h2 className="section-title">Upper Body Strength</h2><p className="text-sm text-ink-muted">4 exercises · 14 sets · about 45 min</p><ol className="flex w-full flex-col gap-2">{exercises.map(([name, sets], i) => <li key={name} className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-surface-muted">{i+1}</span><span className="flex-1">{name}</span><span className="text-sm text-ink-muted">{sets}</span></li>)}</ol><Link to="/workout" className="btn btn-secondary w-full">Start now</Link></section>
          <section className="card min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-3 mb-4"><h2 className="section-title">Recent workouts</h2><button className="btn btn-secondary" onClick={() => setShowForm(!showForm)}>{showForm ? "Cancel" : "Log workout"}</button><button className="btn btn-secondary" onClick={() => exportData("csv")}>Export CSV</button><button className="btn btn-secondary" onClick={() => exportData("json")}>Export JSON</button></div>
          {showForm && <form onSubmit={addWorkout} className="grid gap-3 mb-5"><label>Routine<input className="field" value={routine} onChange={e => setRoutine(e.target.value)} required /></label><label>Minutes<input className="field" type="number" min="1" value={minutes} onChange={e => setMinutes(e.target.value)} required /></label><label>Estimated calories<input className="field" type="number" min="0" value={calories} onChange={e => setCalories(e.target.value)} required /></label><label>Muscle group<select className="field" value={group} onChange={e => setGroup(e.target.value)}>{groups.map(g => <option key={g}>{g}</option>)}</select></label><button className="btn btn-primary">Save workout</button></form>}
          <div className="hidden overflow-x-auto rounded-xl border border-line md:block"><table className="w-full text-left"><thead className="bg-surface-muted text-sm text-ink-muted"><tr>{["Date","Routine","Duration","Est. calories"].map(h => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody className="divide-y divide-line">{workouts.slice(0,5).map(w => <tr key={w.id}><td className="px-4 py-3">{w.date}</td><td className="px-4 py-3 font-medium">{w.routine}</td><td className="px-4 py-3">{w.minutes} min</td><td className="px-4 py-3">{w.calories} kcal</td></tr>)}</tbody></table></div><ul className="divide-y divide-line md:hidden">{workouts.slice(0,5).map(w => <li key={w.id} className="flex justify-between gap-3 py-3"><div><p className="font-medium">{w.routine}</p><p className="text-sm text-ink-muted">{w.date}</p></div><div className="text-right">{w.minutes} min<p className="text-sm text-ink-muted">{w.calories} kcal</p></div></li>)}</ul></section></div>
        </main>
      </div>
    </div>
  </>;
}
