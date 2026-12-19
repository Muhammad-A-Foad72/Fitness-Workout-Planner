import { createContext, useContext, useEffect, useState } from "react";
import { getDemoSession, saveDemoSession, clearDemoSession } from "../demoSession";
import useLocalStorage from "../hooks/useLocalStorage";
import { KEYS } from "../utils";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export default function AppProvider({ children }) {
  const [session, setSession] = useState(getDemoSession);
  const [theme, setTheme] = useLocalStorage(KEYS.theme, "system");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function login(email, remember) {
    saveDemoSession(email, remember);
    setSession(getDemoSession());
  }

  function logout() {
    clearDemoSession();
    setSession(null);
  }

  return <AppContext.Provider value={{ session, login, logout, theme, setTheme }}>{children}</AppContext.Provider>;
}
