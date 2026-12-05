import { NavLink } from "react-router-dom";
import Icon from "./Icon";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import useLocalStorage from "../hooks/useLocalStorage";
import { DEFAULT_PROFILE, KEYS, initials } from "../utils";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { to: "/exercises", label: "Exercises", icon: "dumbbell" },
  { to: "/routines/new", label: "Routines", icon: "list-checks" },
  { to: "/workout", label: "Workout", icon: "timer" },
  { to: "/profile", label: "Profile & Settings", icon: "settings" },
];

export function NavList({ onNavigate }) {
  return (
    <nav aria-label="Main">
      <ul className="flex flex-col gap-1">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} className="nav-link" onClick={onNavigate}>
              <Icon name={link.icon} className="size-5" />
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function UserCard() {
  const [profile] = useLocalStorage(KEYS.profile, DEFAULT_PROFILE);

  return (
    <div className="mt-auto flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-sm font-medium text-primary" aria-hidden="true">
        {initials(profile.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{profile.name}</p>
        <p className="truncate text-sm text-ink-muted">Goal: {profile.goal.toLowerCase()}</p>
      </div>
      <ThemeToggle />
    </div>
  );
}

export default function Sidebar() {
  return (
    <header className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r border-line bg-surface px-4 py-6 lg:flex">
      <Logo to="/dashboard" />
      <NavList />
      <UserCard />
    </header>
  );
}
