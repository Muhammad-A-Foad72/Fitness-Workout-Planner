import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import PublicLayout from "./layouts/PublicLayout";
import { useApp } from "./context/AppContext";
import LibraryProvider from "./context/Library";
import Dashboard from "./pages/Dashboard";
import ExerciseDetail from "./pages/ExerciseDetail";
import Exercises from "./pages/Exercises";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import RoutineBuilder from "./pages/RoutineBuilder";
import Workout from "./pages/Workout";

export function PrivatePages() {
  const { session } = useApp();
  const location = useLocation();
  if (!session?.loggedIn) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return <LibraryProvider><AppLayout /></LibraryProvider>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<PrivatePages />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exercises" element={<Exercises />} />
        <Route path="/exercises/:id" element={<ExerciseDetail />} />
        <Route path="/routines/new" element={<RoutineBuilder />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
