import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="bg-surface border-b border-line">
      <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-2xl font-bold text-primary"
        >
          RepWise
        </Link>
        <div className="hidden lg:flex items-center gap-8">

          <a href="/#features" className="text-ink-muted">
            Features
          </a>

          <a href="/#how-it-works" className="text-ink-muted">
            How it works
          </a>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive ? "text-primary" : "text-ink"
            }
          >
            Log in
          </NavLink>
          <Link to="/register" className="btn-primary">
            Get started
          </Link>
        </div>
        <button
          type="button"
          className="lg:hidden text-2xl text-ink"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>
      {menuOpen && (
        <div className="lg:hidden px-5 pb-5 flex flex-col gap-4 border-t border-line pt-4">

          <a
            href="/#features"
            onClick={() => setMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="/#how-it-works"
            onClick={() => setMenuOpen(false)}
          >
            How it works
          </a>
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            Get started
          </Link>

        </div>
      )}

    </header>
  );
}
export default Navbar;
