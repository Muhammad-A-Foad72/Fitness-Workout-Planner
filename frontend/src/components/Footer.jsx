import { Link } from "react-router-dom";
import Logo from "./Logo";

const linkClass = "font-medium text-ink-muted hover:text-ink";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-4 py-8 sm:px-6 md:gap-6 md:py-12 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="flex flex-col items-start gap-2">
            <Logo />
            <p className="text-sm text-ink-muted">Plan routines, log every set and see your progress.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 md:gap-x-6">
              <li><a href="#features" className={linkClass}>Features</a></li>
              <li><a href="#how-it-works" className={linkClass}>How it works</a></li>
              <li><Link to="/login" className={linkClass}>Log in</Link></li>
              <li><Link to="/register" className={linkClass}>Register</Link></li>
            </ul>
          </nav>
        </div>
        <p className="text-sm text-ink-muted">© 2026 RepWise · SW302 team project</p>
      </div>
    </footer>
  );
}
