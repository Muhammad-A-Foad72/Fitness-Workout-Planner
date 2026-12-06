import { Link } from "react-router-dom";

export default function Logo({ to = "/", textClass = "text-xl", className = "" }) {
  return (
    <Link to={to} className={`flex items-center gap-2 ${className}`.trim()}>
      <span
        className="grid size-8 place-items-center rounded-lg bg-primary font-display font-bold text-on-primary"
        aria-hidden="true"
      >
        R
      </span>
      <span className={`font-display font-bold ${textClass}`}>RepWise</span>
    </Link>
  );
}
