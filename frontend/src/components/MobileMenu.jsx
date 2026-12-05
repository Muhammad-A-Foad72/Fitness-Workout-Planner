import { useEffect } from "react";
import Icon from "./Icon";
import Logo from "./Logo";

export default function MobileMenu({ open, onClose, logoTo, children }) {
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-scrim/50" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="flex h-dvh w-72 flex-col gap-6 bg-surface p-4 pb-6 text-ink shadow-xl"
      >
        <div className="flex items-center justify-between">
          <Logo to={logoTo} />
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={onClose} autoFocus>
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
