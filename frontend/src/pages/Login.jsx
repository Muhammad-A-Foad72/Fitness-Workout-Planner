import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Button from "../components/Button";
import Icon from "../components/Icon";
import InputField from "../components/InputField";
import Modal from "../components/Modal";
import { useApp } from "../context/AppContext";
import { isEmail } from "../utils";

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!isEmail(email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  if (!password) errors.password = "Enter your password.";
  else if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  return errors;
}

const preview = (
  <>
    <div className="mb-6 flex items-center justify-between">
      <h3 className="font-display text-lg font-bold">Weekly Progress</h3>
      <span className="badge badge-primary">This Week</span>
    </div>
    <div className="mb-6 grid grid-cols-2 gap-4">
      <div className="rounded-xl bg-primary-soft p-4">
        <p className="text-sm text-ink-muted">Workouts</p>
        <p className="mt-2 font-display text-2xl font-bold text-primary">4 / 5</p>
      </div>
      <div className="rounded-xl bg-accent-soft p-4">
        <p className="text-sm text-ink-muted">Current Streak</p>
        <p className="mt-2 font-display text-2xl font-bold text-accent">7 Days</p>
      </div>
    </div>
    <div className="mb-2 flex justify-between">
      <p className="text-sm font-semibold">Weekly Goal</p>
      <p className="text-sm font-semibold">80%</p>
    </div>
    <progress className="progress" value="80" max="100" aria-label="Weekly goal completion">80%</progress>
  </>
);

export default function Login() {
  const navigate = useNavigate();
  const { session, login } = useApp();
  const location = useLocation();
  const [values, setValues] = useState(() => {
    return { email: session?.remember ? session.email : "", password: "", remember: Boolean(session?.remember) };
  });
  const [errors, setErrors] = useState({});
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSent, setResetSent] = useState(false);

  function handleChange(event) {
    const { name, type, checked, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    login(values.email.trim(), values.remember);
    navigate(location.state?.from || "/dashboard", { replace: true });
  }

  function handleReset(event) {
    event.preventDefault();
    if (!isEmail(resetEmail.trim())) {
      setResetError("Enter a valid email address, like name@example.com.");
      return;
    }
    setResetError("");
    setResetOpen(false);
    setResetSent(true);
  }

  function openReset() {
    setResetEmail(values.email);
    setResetError("");
    setResetOpen(true);
  }

  return (
    <AuthShell
      brandTitle="Your fitness journey continues here."
      brandText="Plan your routines, track every workout, and stay motivated to reach your goals."
      preview={preview}
    >
      <h1 className="page-title mb-3">Welcome back</h1>
      <p className="mb-3 text-sm text-ink-muted">Local demo: use nour.adel@example.com and RepWise1. Use sample data only.</p>
      <p className="mb-8 text-ink-muted">Log in to continue your fitness journey.</p>
      {resetSent && (
        <p className="mb-6 flex items-start gap-2 font-medium text-success" role="status">
          <Icon name="check" className="size-5" />
          Password reset requested. This demo does not send email.
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <InputField
          id="email"
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <InputField
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="option text-sm text-ink-muted">
            <input type="checkbox" name="remember" className="check" checked={values.remember} onChange={handleChange} />
            Remember me
          </label>
          <button type="button" className="link text-sm" onClick={openReset}>
            Forgot password?
          </button>
        </div>
        <Button type="submit" className="w-full">
          Log in
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-ink-muted">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="link">
          Register
        </Link>
      </p>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Reset your password">
        <p className="mt-2 text-ink-muted">Enter your email to try the password reset flow.</p>
        <form className="mt-5 flex flex-col gap-5" onSubmit={handleReset} noValidate>
          <InputField
            id="reset-email"
            label="Email Address"
            type="email"
            autoComplete="email"
            value={resetEmail}
            onChange={(event) => setResetEmail(event.target.value)}
            error={resetError}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Request reset</Button>
          </div>
        </form>
      </Modal>
    </AuthShell>
  );
}
