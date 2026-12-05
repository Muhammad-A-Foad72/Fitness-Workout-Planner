import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState(() => {
    const user = JSON.parse(
      localStorage.getItem("repwiseUser")
    );
    return user?.email || "";
  });

  const [password, setPassword] = useState("");

  const [remember, setRemember] = useState(() => {
    return localStorage.getItem("repwiseUser") !== null;
  });

  const [errors, setErrors] = useState({});
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    document.title = "Login | RepWise";
  }, []);
 function handleLogin(e) {
  e.preventDefault();

  const newErrors = {};

  if (!email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    newErrors.email = "Enter a valid email address";
  }

  if (!password) {
    newErrors.password = "Password is required";
  } else if (password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) {
    return;
  }

  const registeredUser = JSON.parse(
    localStorage.getItem("user")
  );

  if (!registeredUser) {
    setErrors({
      email: "No account found. Please register first."
    });
    return;
  }

  if (registeredUser.email.toLowerCase() !== email.trim().toLowerCase()) {
    setErrors({
      email: "Email is not registered."
    });
    return;
  }

  const user = {
    name: registeredUser.name,
    email: registeredUser.email,
    isLoggedIn: true
  };

  localStorage.removeItem("repwiseUser");
  sessionStorage.removeItem("repwiseUser");

  if (remember) {
    localStorage.setItem(
      "repwiseUser",
      JSON.stringify(user)
    );
  } else {
    sessionStorage.setItem(
      "repwiseUser",
      JSON.stringify(user)
    );
  }

  navigate("/dashboard");
}
  function handleReset(e) {
    e.preventDefault();
    setResetSent(true);
    setShowReset(false);
    setResetEmail("");
  }
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Brand Panel */}
        <aside
          className="hidden lg:flex bg-primary text-on-primary p-12 flex-col justify-between"
          aria-labelledby="brand-title"
        >
          <Link to="/" className="font-display text-3xl font-bold">
            RepWise
          </Link>
          <div className="max-w-lg">
            <h2
              id="brand-title"
              className="font-display text-4xl font-bold leading-tight mb-5"
            >
              Your fitness journey continues here.
            </h2>
            <p className="text-lg mb-10">
              Plan your routines, track every workout,
              and stay motivated to reach your goals.
            </p>
            {/* Dashboard Preview */}
            <div className="card text-ink shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold text-lg">
                  Weekly Progress
                </h3>
                <span className="badge badge-primary">
                  This Week
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary-soft rounded-xl p-4">
                  <p className="text-sm text-ink-muted">
                    Workouts
                  </p>
                  <p className="font-display text-2xl font-bold text-primary mt-2">
                    4 / 5
                  </p>
                </div>
                <div className="bg-accent-soft rounded-xl p-4">
                  <p className="text-sm text-ink-muted">
                    Current Streak
                  </p>
                  <p className="font-display text-2xl font-bold text-accent mt-2">
                    7 Days
                  </p>
                </div>
              </div>
              <div className="flex justify-between mb-2">
                <p className="font-semibold text-sm">
                  Weekly Goal
                </p>
                <p className="font-semibold text-sm">
                  80%
                </p>
              </div>
              <progress
                className="progress"
                value="80"
                max="100"
                aria-label="Weekly goal completion"
              >
                80%
              </progress>
            </div>
          </div>
          <p className="text-sm">
            © 2026 RepWise. All rights reserved.
          </p>
        </aside>
        {/* Login Form */}
        <main
          id="main"
          className="flex items-center justify-center px-5 py-12 sm:px-8"
        >
          <div className="card w-full max-w-md sm:p-10">
            {/* Mobile Logo */}
            <Link
              to="/"
              className="lg:hidden flex items-center gap-2 mb-8"
            >
              <span
                className="grid size-8 place-items-center rounded-lg bg-primary font-display font-bold text-on-primary"
                aria-hidden="true"
              >
                R
              </span>
              <span className="font-display text-2xl font-bold">
                RepWise
              </span>
            </Link>
            <h1 className="page-title mb-3">
              Welcome back
            </h1>
            <p className="text-ink-muted mb-8">
              Log in to continue your fitness journey.
            </p>
            {resetSent && (
              <p className="mb-6 text-success font-medium" role="status">
                Password reset requested (Demo).
              </p>
            )}
            <form onSubmit={handleLogin} noValidate>
              {/* Email */}
              <div className="mb-5">
                <label htmlFor="email" className="field-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="field"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                {errors.email && (
                  <p className="text-sm text-[#dc2626] mt-2" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              {/* Password */}
              <div className="mb-5">
                <label htmlFor="password" className="field-label">
                  Password
                </label>

                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="field"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {errors.password && (
                  <p className="text-sm text-[#dc2626] mt-2" role="alert">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex flex-wrap justify-between items-center gap-3 mb-7">

                <label className="option text-sm text-ink-muted">
                  <input
                    type="checkbox"
                    name="remember"
                    className="check"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />

                  Remember me
                </label>

                <button
                  type="button"
                  className="link text-sm"
                  onClick={() => {
                    setResetEmail(email);
                    setShowReset(true);
                    setResetSent(false);
                  }}
                >
                  Forgot password?
                </button>

              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                Log in
              </button>

            </form>

            <p className="text-center text-sm text-ink-muted mt-7">
              Don't have an account?{" "}

              <Link to="/register" className="link">
                Register
              </Link>
            </p>

          </div>

          {/* Reset Password */}
          {showReset && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center">

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="reset-title"
                className="w-full sm:max-w-md bg-surface text-ink rounded-t-2xl sm:rounded-2xl p-6 shadow-xl"
              >
                <h2 id="reset-title" className="section-title">
                  Reset your password
                </h2>

                <p className="mt-2 text-ink-muted">
                  Enter your email to request a password reset.
                </p>

                <form
                  className="mt-5 flex flex-col gap-5"
                  onSubmit={handleReset}
                >
                  <div>
                    <label
                      htmlFor="reset-email"
                      className="field-label"
                    >
                      Email Address
                    </label>

                    <input
                      id="reset-email"
                      type="email"
                      className="field"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      autoComplete="email"
                      required
                      autoFocus
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowReset(false)}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="btn btn-primary"
                    >
                      Send reset link
                    </button>

                  </div>
                </form>

              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
