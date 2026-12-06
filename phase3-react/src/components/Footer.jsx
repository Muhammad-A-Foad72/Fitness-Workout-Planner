import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-surface border-t border-line">
      <div className="max-w-6xl mx-auto px-5 py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <Link
            to="/"
            className="font-display text-2xl font-bold text-primary"
          >
            RepWise
          </Link>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-ink-muted">

            <Link to="/">Home</Link>

            <a href="/#features">Features</a>

            <a href="/#how-it-works">How it works</a>

            <Link to="/login">Log in</Link>

            <Link to="/register">Register</Link>

          </div>

          <p className="text-sm text-ink-muted">
            © 2026 RepWise. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
