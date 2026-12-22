import { createContext, useContext, useEffect, useState } from "react";
import { requestExercises } from "../services/exercises";
import Button from "../components/Button";
import Loading from "../components/Loading";
import useLocalStorage from "../hooks/useLocalStorage";
import { KEYS } from "../utils";
import seed from "../../../backend/data/routines.json";

const Library = createContext(null);
export const useLibrary = () => useContext(Library);

export default function LibraryProvider({ children }) {
  const [exercises, setExercises] = useState(null);
  const [routines, setRoutines] = useLocalStorage(KEYS.routines, seed);
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (failed) return;
    let active = true;
    requestExercises().then(list => {
      if (active) setExercises(list);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [failed]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  function notify(message, error = false) {
    setToast({ message, error });
  }

  function addToRoutine(exerciseId, { routineId, sets, reps, rest }) {
    setRoutines(routines.map(routine => routine.id === routineId
      ? { ...routine, exercises: [...routine.exercises, { exerciseId, sets, reps, rest }] }
      : routine));
    notify("Added to routine");
  }

  async function change(method, item) {
    if (saving) return false;
    setSaving(true);
    const previous = exercises;
    if (method === "POST") setExercises([...previous, item]);
    if (method === "PUT") setExercises(previous.map(e => e.id === item.id ? item : e));
    if (method === "DELETE") setExercises(previous.filter(e => e.id !== item.id));
    try {
      const list = await requestExercises(method, method === "POST" ? null : item.id, item);
      setExercises(list);
      notify({ POST: "Exercise added", PUT: "Exercise updated", DELETE: "Exercise deleted" }[method]);
      return true;
    } catch {
      setExercises(previous);
      notify("Could not save. Change undone. Check your connection and try again.", true);
      return false;
    } finally {
      setSaving(false);
    }
  }

  if (failed) return <div className="card m-6" role="alert">Could not load exercises. <Button onClick={() => setFailed(false)}>Retry</Button></div>;
  if (!exercises) return <Loading />;
  return <Library.Provider value={{ exercises, change, saving, routines, setRoutines, addToRoutine, notify }}>
    {children}
    {(saving || toast) && <div className="card pointer-events-none fixed right-4 bottom-24 z-50 max-w-xs shadow-xl" role={toast?.error ? "alert" : "status"}>
      {saving ? "Saving…" : toast.message}
    </div>}
  </Library.Provider>;
}
