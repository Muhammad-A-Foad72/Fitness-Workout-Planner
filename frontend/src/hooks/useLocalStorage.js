import { useEffect, useState } from "react";

const SYNC_EVENT = "repwise:storage";

function readStored(key, initialValue) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {
    // unreadable or blocked storage: fall back to the initial value
  }
  return typeof initialValue === "function" ? initialValue() : initialValue;
}

/** Persist a JSON value under key and sync changes between components and tabs. */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStored(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: keep working in memory
    }
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key, value } }));
  }, [key, value]);

  useEffect(() => {
    function adopt(next) {
      setValue((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    }
    function onSync(event) {
      if (event.detail.key === key) adopt(event.detail.value);
    }
    function onStorage(event) {
      if (event.key === key && event.newValue !== null) adopt(JSON.parse(event.newValue));
    }
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onStorage);
    };
  }, [key]);

  return [value, setValue];
}
