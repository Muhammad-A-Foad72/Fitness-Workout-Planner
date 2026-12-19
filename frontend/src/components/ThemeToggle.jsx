import { useApp } from "../context/AppContext";
import Icon from "./Icon";

export default function ThemeToggle({ className = "" }) {
  const { theme, setTheme } = useApp();
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && systemDark);

  return (
    <button
      type="button"
      className={`icon-btn ${className}`.trim()}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Icon name={isDark ? "sun" : "moon"} />
    </button>
  );
}
