# Phase 3 Plan: Core React Components

Goal: turn the Phase 2 static prototype into a simple React single-page app.
Keep it basic. Anything beyond the Phase 3 brief is out of scope.

## Requirements (from the course brief)

1. Vite + React project with Tailwind installed locally (no CDN). All pages become React page components, still responsive on desktop and mobile.
2. Reusable components that take props. Lists are rendered with `.map()` and unique `key`s.
3. React Router: no full-page reloads, a dynamic route with a URL parameter, a 404 route, and `<NavLink>` for the active link.
4. Hooks and events (`useState`, `useEffect`, `onClick`, `onChange`, `onSubmit`):
   - Controlled inputs with validation and error messages on Login, Register and the routine form.
   - Library page: live search, category filter, sorting, add, edit and delete.
   - Dashboard: counters and charts update when the data changes.
5. Data comes from local mock JSON. State is saved in `localStorage` (user-added items, theme, fake login).
6. README documents the React features, the component structure, and `npm install` / `npm run dev`.

Grading weights: reusable components 15%, routing 5%, basic state 5%, code quality and design fidelity 5%.

## Decisions

- Charts: no external package. Draw bars and the doughnut with plain HTML/CSS (or inline SVG) sized from the data.
- Auth: fake. Login and Register only validate the fields, then set a `localStorage` flag. No real backend and no protected routes (that is Phase 4).
- Repo layout: the Vite project lives in `frontend/`, as the brief requires.

## Starting point (Phase 2)

- 9 core pages plus 11 near-identical exercise detail pages. The 11 pages become one `/exercises/:id` route.
- The sidebar, mobile header, and public header/footer are repeated on every page. They become layout components.
- Tailwind theme tokens and component classes (`btn`, `card`, `field`, `badge`, ...) in `frontend/src/styles/input.css` are reused as they are.
- Sample data: `frontend/assets/data/recent-workouts.json`.
- Needs a small rewrite: dark mode currently uses `#theme-dark` radio inputs, so it becomes a class on `<html>` saved to `localStorage`. The popover `<dialog>`s become a React `Modal`.

## Target structure

```
frontend/
  index.html, vite.config.js
  src/
    main.jsx, App.jsx            router
    styles/input.css             moved from Phase 2
    data/exercises.json          the 11 exercises
    data/workouts.json           workout history
    components/                  Navbar, Sidebar, Footer, Button, InputField,
                                 ExerciseCard, StatCard, Modal, ThemeToggle
    layouts/                     PublicLayout, AppLayout
    pages/                       Landing, Login, Register, Dashboard, Exercises,
                                 ExerciseDetail, RoutineBuilder, Workout,
                                 Profile, NotFound
    hooks/useLocalStorage.js     the only custom hook
```

## Routes

| Path | Page |
| ---- | ---- |
| `/` | Landing |
| `/login` | Login |
| `/register` | Register |
| `/dashboard` | Dashboard |
| `/exercises` | Exercise library |
| `/exercises/:id` | Exercise detail |
| `/routines/new` | Routine builder |
| `/workout` | Active workout |
| `/profile` | Profile and settings |
| `*` | 404 Not Found |

## Steps

1. **Setup.** Create the Vite React app in `frontend/`, add Tailwind with `@tailwindcss/vite`, move `input.css` and `assets/`, and update `package.json` scripts.
2. **Data.** Build `exercises.json` from the existing HTML detail pages. Add `workouts.json`.
3. **Layouts and shared components.** Sidebar, mobile header, footer, `Button`, `InputField`, `Modal`, cards.
4. **Routing.** Wire all routes, `NavLink` for the active state, and the 404 page.
5. **Pages, easiest first:** Landing and NotFound, Login and Register (validation), Exercises (search, filter, sort, add, edit, delete), ExerciseDetail (with the add-to-routine modal), RoutineBuilder, Dashboard (hand-built charts), Workout, Profile.
6. **Persistence.** `useLocalStorage` for routines, user-added exercises, the fake login flag, and the theme.
7. **README and cleanup.** Update the README, remove the old static pages, and commit in small, meaningful steps from every member.

## Out of scope

- Redux or Context, a real or mock API, `json-server`, and protected routes (Phase 4).
- Debounced search, pagination, drag-and-drop, lazy loading, and automated tests (bonus tracks or Phase 4).
- Any charting library.

## Work split

Four members, one vertical slice each. Each member writes and commits their own slice and must be able to explain it in the lab. Names are still to be filled in.

| Slice | Owner | Scope |
| ----- | ----- | ----- |
| 1. App shell | _TBD_ | Vite setup, layouts, Sidebar/Navbar/Footer, routing, `NavLink`, 404, theme toggle |
| 2. Authentication | _TBD_ | Login, Register, `InputField`, `Button`, validation, fake auth in `localStorage` |
| 3. Exercises | _TBD_ | Library page (search, filter, sort, add, edit, delete), `ExerciseCard`, detail page, `Modal` |
| 4. Dashboard and routines | _TBD_ | Dashboard counters and charts, RoutineBuilder, Workout, Profile |

## Definition of done

- [ ] All routes work without a full-page reload, and the active nav link is highlighted
- [ ] `/exercises/:id` loads the right exercise, and unknown paths show the 404 page
- [ ] Login, Register and the routine form show validation errors
- [ ] Library search, filter, sort, add, edit and delete all work
- [ ] Dashboard counters and charts change when the data changes
- [ ] Theme, routines and fake login survive a page refresh
- [ ] Layout works on mobile and desktop
- [ ] README updated, and `npm install` then `npm run dev` works on a fresh clone
