import { KEYS } from "./utils";

export function getDemoSession() {
  try {
    const stored = sessionStorage.getItem(KEYS.auth) ?? localStorage.getItem(KEYS.auth);
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function clearDemoSession() {
  sessionStorage.removeItem(KEYS.auth);
  localStorage.removeItem(KEYS.auth);
}

export function saveDemoSession(email, remember = false) {
  clearDemoSession();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(KEYS.auth, JSON.stringify({ loggedIn: true, email, remember }));
}
