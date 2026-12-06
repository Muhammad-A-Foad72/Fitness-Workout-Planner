import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Button from "../components/Button";
import Icon from "../components/Icon";
import InputField from "../components/InputField";
import useLocalStorage from "../hooks/useLocalStorage";
import { DEFAULT_PROFILE, KEYS, isEmail } from "../utils";

function validate({ fullname, email, password, confirm, terms }) {
  const errors = {};
  if (!fullname.trim()) errors.fullname = "Enter your full name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!isEmail(email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  if (!password) errors.password = "Create a password.";
  else if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (!confirm) errors.confirm = "Confirm your password.";
  else if (confirm !== password) errors.confirm = "Passwords do not match.";
  if (!terms) errors.terms = "You must agree to the Terms of Service and Privacy Policy.";
  return errors;
}

const preview = (
  <>
    <div className="mb-6 flex items-center justify-between">
      <h3 className="font-display text-lg font-bold">Your Fitness Goals</h3>
      <span className="badge badge-primary">Weekly Plan</span>
    </div>
    <div className="mb-6 grid grid-cols-2 gap-4">
      <div className="rounded-xl bg-primary-soft p-4">
        <p className="text-sm text-ink-muted">Weekly Workouts</p>
        <p className="mt-2 font-display text-2xl font-bold text-primary">5 Days</p>
      </div>
      <div className="rounded-xl bg-accent-soft p-4">
        <p className="text-sm text-ink-muted">Daily Goal</p>
        <p className="mt-2 font-display text-2xl font-bold text-accent">60 Min</p>
      </div>
    </div>
    <p className="mb-3 text-sm font-semibold">Build healthy habits, one workout at a time.</p>
    <progress className="progress" value="75" max="100" aria-label="Weekly plan progress">75%</progress>
  </>
);

export default function Register() {
  const navigate = useNavigate();
  const [, setAuth] = useLocalStorage(KEYS.auth, null);
  const [, setProfile] = useLocalStorage(KEYS.profile, DEFAULT_PROFILE);
  const [values, setValues] = useState({ fullname: "", email: "", password: "", confirm: "", terms: false });
  const [errors, setErrors] = useState({});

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
    setProfile((prev) => ({ ...prev, name: values.fullname.trim(), email: values.email.trim() }));
    setAuth({ loggedIn: true, email: values.email.trim() });
    navigate("/dashboard");
  }

  return (
    <AuthShell
      brandTitle="Start your fitness journey today."
      brandText="Create your account, build workout plans, track your progress, and reach your goals."
      preview={preview}
    >
      <h1 className="page-title mb-3">Create your account</h1>
      <p className="mb-8 text-ink-muted">Join RepWise and start reaching your fitness goals.</p>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <InputField
          id="fullname"
          label="Full Name"
          placeholder="Enter your full name"
          autoComplete="name"
          value={values.fullname}
          onChange={handleChange}
          error={errors.fullname}
        />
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
          placeholder="Create a password"
          autoComplete="new-password"
          hint="Password must be at least 8 characters."
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <InputField
          id="confirm"
          name="confirm"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          autoComplete="new-password"
          value={values.confirm}
          onChange={handleChange}
          error={errors.confirm}
        />
        <div>
          <label className="flex items-start gap-3 text-sm text-ink-muted">
            <input
              type="checkbox"
              name="terms"
              className="check mt-0.5"
              checked={values.terms}
              onChange={handleChange}
              aria-invalid={errors.terms ? "true" : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span>
              I agree to the <a href="#" className="link">Terms of Service</a> and{" "}
              <a href="#" className="link">Privacy Policy</a>
            </span>
          </label>
          {errors.terms && (
            <p id="terms-error" className="field-error" role="alert">
              <Icon name="triangle-alert" className="size-5" />
              {errors.terms}
            </p>
          )}
        </div>
        <Button type="submit" className="w-full">
          Create Account
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link to="/login" className="link">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
