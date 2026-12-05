import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!terms) {
      setError("Please accept the terms and conditions.");
      return;
    }
    const user = {
      name: name.trim(),
      email: email.trim()
    };
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/login");
  }
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-canvas text-ink">
      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-center bg-primary p-16 text-white">
        <Link to="/" className="font-display text-4xl font-bold mb-12">
          RepWise
        </Link>
        <h1 className="font-display text-5xl font-bold mb-6">
          Start your fitness journey today.
        </h1>
        <p className="text-lg mb-8">
          Build workout routines, track your progress,
          and achieve your fitness goals.
        </p>
        <div className="space-y-4">
          <p>✓ Personalized workout routines</p>
          <p>✓ Track your fitness progress</p>
          <p>✓ Explore exercise library</p>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="lg:hidden block font-display text-3xl font-bold text-primary mb-8"
          >
            RepWise
          </Link>
          <h2 className="font-display text-3xl font-bold mb-2">
            Create your account
          </h2>
          <p className="text-ink-muted mb-8">
            Start building a stronger version of yourself.
          </p>
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="name" className="block font-medium mb-2">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                className="field w-full"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-medium mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="field w-full"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="block font-medium mb-2">
                Password
              </label>

              <input
                id="password"
                type="password"
                className="field w-full"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block font-medium mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                className="field w-full"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <label className="flex items-center gap-3 text-sm">

              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
              />

              <span>
                I agree to the terms and conditions.
              </span>

            </label>

            {error && (
              <p role="alert" className="text-[#dc2626] text-sm">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="btn-primary w-full"
            >
              Create Account
            </button>
          </form>
          <p className="text-center text-ink-muted mt-6">
            Already have an account?{" "}

            <Link
              to="/login"
              className="text-primary font-semibold"
            >
              Log in
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}
export default Register;
