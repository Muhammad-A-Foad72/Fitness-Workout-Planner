import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Icon from "../components/Icon";
import InputField from "../components/InputField";
import Modal from "../components/Modal";
import Switch from "../components/Switch";
import useLocalStorage from "../hooks/useLocalStorage";
import { clearDemoSession } from "../demoSession";
import { DEFAULT_PROFILE, KEYS, initials, isEmail } from "../utils";

const GOALS = ["Build strength", "Lose weight", "Improve endurance", "Stay active"];
const THEMES = [
  { value: "system", label: "Match my device" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];
const SECTIONS = [
  ["personal", "Personal details"],
  ["goals", "Goals"],
  ["appearance", "Appearance"],
  ["notifications", "Notifications"],
  ["account", "Account"],
];

function validate({ name, email, height, weight }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your full name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!isEmail(email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  const h = Number(height);
  const w = Number(weight);
  if (height === "" || !Number.isFinite(h) || h < 100 || h > 250) errors.height = "Height must be between 100 and 250 cm.";
  if (weight === "" || !Number.isFinite(w) || w < 30 || w > 300) errors.weight = "Weight must be between 30 and 300 kg.";
  return errors;
}

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useLocalStorage(KEYS.profile, DEFAULT_PROFILE);
  const [theme, setTheme] = useLocalStorage(KEYS.theme, "system");
  const [draft, setDraft] = useState({
    name: profile.name,
    email: profile.email,
    height: profile.height,
    weight: profile.weight,
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  function handleDraft(event) {
    const { name, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(draft);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSaved(false);
      return;
    }
    setProfile((prev) => ({ ...prev, ...draft, name: draft.name.trim(), email: draft.email.trim() }));
    setSaved(true);
  }

  function handleSetting(event) {
    const { name, type, checked, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function logOut() {
    clearDemoSession();
    navigate("/");
  }

  function deleteAccount() {
    clearDemoSession();
    [KEYS.profile, KEYS.exercises, KEYS.routines, KEYS.workouts].forEach((key) => window.localStorage.removeItem(key));
    navigate("/");
  }

  return (
    <>
      <div>
        <h1 className="page-title">Profile and settings</h1>
        <p className="mt-1 text-ink-muted">Manage your details, goals and preferences.</p>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
        <nav className="hidden xl:sticky xl:top-8 xl:block xl:w-60 xl:shrink-0" aria-label="Settings sections">
          <ul className="flex flex-col gap-1">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="nav-link">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-1 flex-col gap-4 xl:gap-6">
          <section className="card flex flex-col gap-4 sm:flex-row sm:items-center md:gap-6" aria-labelledby="profile-name">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-xl font-semibold text-primary" aria-hidden="true">
              {initials(profile.name)}
            </span>
            <div className="flex flex-col items-start gap-2">
              <h2 id="profile-name" className="section-title">{profile.name}</h2>
              <p className="text-sm text-ink-muted">Member since September 2026</p>
              <ul className="flex flex-wrap gap-2">
                <li className="badge badge-primary">Goal: {profile.goal.toLowerCase()}</li>
                <li className="badge badge-neutral">{profile.weekly} workouts a week</li>
              </ul>
            </div>
          </section>

          <section id="personal" className="card scroll-mt-20 xl:scroll-mt-8" aria-labelledby="personal-title">
            <h2 id="personal-title" className="section-title">Personal details</h2>
            <p className="mt-1 text-sm text-ink-muted">Used to estimate calories. Only you can see these.</p>
            <form className="mt-5 flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField id="full-name" name="name" label="Full name" autoComplete="name" value={draft.name} onChange={handleDraft} error={errors.name} />
                <InputField id="email" name="email" label="Email" type="email" autoComplete="email" value={draft.email} onChange={handleDraft} error={errors.email} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField id="height" name="height" label="Height (cm)" type="number" min="100" max="250" value={draft.height} onChange={handleDraft} error={errors.height} />
                <InputField id="weight" name="weight" label="Weight (kg)" type="number" min="30" max="300" value={draft.weight} onChange={handleDraft} error={errors.weight} />
              </div>
              {saved && (
                <p className="flex items-center gap-2 font-medium text-success" role="status">
                  <Icon name="check" className="size-5" />
                  Changes saved
                </p>
              )}
              <div className="flex sm:justify-end">
                <Button type="submit" className="w-full sm:w-auto">Save changes</Button>
              </div>
            </form>
          </section>

          <section id="goals" className="card scroll-mt-20 xl:scroll-mt-8" aria-labelledby="goals-title">
            <h2 id="goals-title" className="section-title">Goals</h2>
            <p className="mt-1 text-sm text-ink-muted">These shape your dashboard targets.</p>
            <div className="mt-5 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField as="select" id="goal" name="goal" label="Fitness goal" value={profile.goal} onChange={handleSetting}>
                  {GOALS.map((goal) => (
                    <option key={goal} value={goal}>{goal}</option>
                  ))}
                </InputField>
                <InputField as="select" id="weekly" name="weekly" label="Weekly target" value={profile.weekly} onChange={handleSetting}>
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={String(n)}>{n} {n === 1 ? "workout" : "workouts"}</option>
                  ))}
                </InputField>
              </div>
              <fieldset>
                <legend className="field-label">Units</legend>
                <div className="mt-1 flex flex-wrap gap-x-6">
                  <label className="option">
                    <input type="radio" name="units" value="kg" className="check" checked={profile.units === "kg"} onChange={handleSetting} />
                    Kilograms (kg)
                  </label>
                  <label className="option">
                    <input type="radio" name="units" value="lb" className="check" checked={profile.units === "lb"} onChange={handleSetting} />
                    Pounds (lb)
                  </label>
                </div>
              </fieldset>
            </div>
          </section>

          <section id="appearance" className="card scroll-mt-20 xl:scroll-mt-8" aria-labelledby="appearance-title">
            <h2 id="appearance-title" className="section-title">Appearance</h2>
            <p className="mt-1 text-sm text-ink-muted">Match my device follows your phone or computer setting.</p>
            <fieldset className="mt-3">
              <legend className="field-label">Theme</legend>
              <div className="mt-2 flex flex-col sm:flex-row sm:gap-6">
                {THEMES.map((option) => (
                  <label key={option.value} className="option">
                    <input type="radio" name="theme" value={option.value} className="check" checked={theme === option.value} onChange={() => setTheme(option.value)} />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          <section id="notifications" className="card scroll-mt-20 xl:scroll-mt-8" aria-labelledby="notifications-title">
            <h2 id="notifications-title" className="section-title">Notifications</h2>
            <div className="mt-3 flex flex-col">
              <Switch name="reminders" label="Workout reminders" checked={profile.reminders} onChange={handleSetting} />
              <Switch name="summary" label="Weekly progress summary" checked={profile.summary} onChange={handleSetting} />
              <Switch name="streak" label="Streak alerts" checked={profile.streak} onChange={handleSetting} />
            </div>
          </section>

          <section id="account" className="card scroll-mt-20 border-danger xl:scroll-mt-8" aria-labelledby="account-title">
            <h2 id="account-title" className="section-title">Account</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Deleting your account removes your routines and workout history. This cannot be undone.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" icon="log-out" onClick={logOut}>Log out</Button>
              <Button variant="danger" icon="trash" onClick={() => setDeleteOpen(true)}>Delete account</Button>
            </div>
          </section>
        </div>
      </div>

      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete your account?">
        <p className="mt-2 text-ink-muted">Your routines and workout history will be removed. This cannot be undone.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={() => setDeleteOpen(false)} data-autofocus>Keep my account</Button>
          <Button variant="danger" icon="trash" onClick={deleteAccount}>Delete account</Button>
        </div>
      </Modal>
    </>
  );
}
