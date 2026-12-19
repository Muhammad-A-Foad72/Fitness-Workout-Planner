import { useCallback, useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "./Button";
import Icon from "./Icon";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import { getDemoSession } from "../demoSession";

const anchors = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const loggedIn = getDemoSession()?.loggedIn;
  const accountLinks = loggedIn ? (
    <Button to="/dashboard">Dashboard</Button>
  ) : (
    <>
      <Button to="/login" variant="secondary">Log in</Button>
      <Button to="/register">Get started</Button>
    </>
  );

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-14 max-w-page items-center justify-between pr-2 pl-4 sm:px-6 md:h-18 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {anchors.map((a) => (
              <li key={a.href}>
                <a href={a.href} className="font-medium text-ink-muted hover:text-ink">
                  {a.label}
                </a>
              </li>
            ))}
            <li>
              <NavLink to="/exercises" className="font-medium text-ink-muted hover:text-ink aria-[current=page]:text-ink">
                Exercises
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {accountLinks}
        </div>
        <button type="button" className="icon-btn md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Icon name="menu" />
        </button>
      </div>
      <MobileMenu open={open} onClose={close}>
        <nav aria-label="Main">
          <ul className="flex flex-col gap-1">
            {anchors.map((a) => (
              <li key={a.href}>
                <a href={a.href} className="nav-link" onClick={close}>
                  {a.label}
                </a>
              </li>
            ))}
            <li>
              <NavLink to="/exercises" className="nav-link" onClick={close}>
                Exercises
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <ThemeToggle className="self-start" />
          {accountLinks}
        </div>
      </MobileMenu>
    </header>
  );
}
