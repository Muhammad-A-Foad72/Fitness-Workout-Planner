import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Icon from "../components/Icon";
import Logo from "../components/Logo";
import MobileMenu from "../components/MobileMenu";
import Sidebar, { NavList, UserCard } from "../components/Sidebar";
import useLocalStorage from "../hooks/useLocalStorage";
import { DEFAULT_PROFILE, KEYS, initials } from "../utils";

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile] = useLocalStorage(KEYS.profile, DEFAULT_PROFILE);
  const { pathname } = useLocation();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="lg:flex">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-surface pr-4 pl-2 lg:hidden">
            <button type="button" className="icon-btn" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Icon name="menu" />
            </button>
            <Logo to="/dashboard" />
            <span className="grid size-8 place-items-center rounded-full bg-primary-soft text-sm font-medium text-primary" aria-hidden="true">
              {initials(profile.name)}
            </span>
          </header>
          <main
            id="main"
            className="mx-auto flex w-full max-w-page flex-col gap-4 px-4 pt-4 pb-8 sm:px-6 lg:gap-6 lg:px-8 lg:pt-8 lg:pb-12"
          >
            <Outlet />
          </main>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={closeMenu} logoTo="/dashboard">
        <NavList onNavigate={closeMenu} />
        <UserCard />
      </MobileMenu>
    </>
  );
}
