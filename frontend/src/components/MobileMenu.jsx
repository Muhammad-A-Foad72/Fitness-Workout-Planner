import { useEffect, useRef } from "react";
import Icon from "./Icon";
import Logo from "./Logo";

export default function MobileMenu({ open, onClose, logoTo, children }) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    panel.current.querySelector("button").focus();
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const links = panel.current.querySelectorAll("a, button");
      const first = links[0];
      const last = links[links.length - 1];
      if (document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previous.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-scrim/50" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="flex h-dvh w-72 flex-col gap-6 bg-surface p-4 pb-6 text-ink shadow-xl"
      >
        <div className="flex items-center justify-between">
          <Logo to={logoTo} />
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
