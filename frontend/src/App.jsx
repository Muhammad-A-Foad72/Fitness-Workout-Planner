import { lazy, Suspense } from "react";
import Loading from "./components/Loading";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import PublicLayout from "./layouts/PublicLayout";
import { useApp } from "./context/AppContext";
import LibraryProvider from "./context/Library";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ExerciseDetail = lazy(() => import("./pages/ExerciseDetail"));
const Exercises = lazy(() => import("./pages/Exercises"));
const Landing = lazy(() => import("./pages/Landing"));
const Login = lazy(() => import("./pages/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Profile = lazy(() => import("./pages/Profile"));
const Register = lazy(() => import("./pages/Register"));
const RoutineBuilder = lazy(() => import("./pages/RoutineBuilder"));
const Workout = lazy(() => import("./pages/Workout"));

export function PrivatePages() {
  const { session } = useApp();
  const location = useLocation();
  if (!session?.loggedIn) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return <LibraryProvider><AppLayout /></LibraryProvider>;
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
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
    </Suspense>
  );
}
