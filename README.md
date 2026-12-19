# RepWise - Fitness & Workout Planner

SW 302 - User Interface Development, Fall 2026.

RepWise is a frontend web application for planning workout routines, logging
completed exercises, and tracking physical activity over time. This repository
holds the **Phase 3 React app**: a single-page application built with Vite,
React, React Router and a local Tailwind CSS v4 build. There is no backend; data
comes from local mock JSON and is saved in the browser with `localStorage`.

## Team

| Member | Pages to present | What to show the TA |
| ------ | ---------------- | ------------------- |
| Mohamed | Landing (`/`), Login (`/login`), Register (`/register`), Dashboard (`/dashboard`) | Walk through registration and sign-in, explain “Remember me,” then log a workout and show how it changes the dashboard. |
| Muhammad Foad | Profile & Settings (`/profile`), Not Found (`*`) | Save a profile change, switch themes, and refresh. Open an unknown URL and explain how the router handles it. |
| Ahmed Mohdaly | Exercise Library (`/exercises`), Exercise Detail (`/exercises/:id`) | Search, filter, sort, and edit an exercise. Open its detail page and show how the URL identifies the exercise and how to add it to a routine. |
| Omar Amgad | Routine Builder (`/routines/new`), Active Workout (`/workout`) | Build and save a routine, start it, check off sets, show the rest timer, and finish the workout. |

Each page has one TA presenter. Mohamed keeps the four pages from his original
branch (merge `3fd291d`); the other six routes are split two per person. For a
continuous demo, Mohamed opens with landing and sign-in, Ahmed shows the exercise
library, Omar builds and finishes a routine, Mohamed shows the dashboard result,
and Muhammad closes with profile settings and the 404 page.

## Setup and running

Prerequisite: a current Node.js LTS release with npm.

```sh
cd frontend
npm install
npm run dev
```

Open <http://localhost:3481>. Other scripts:

```sh
npm run build     # production build into frontend/dist
npm run preview   # serve the production build on port 3481
```

The port (3481) is fixed in `frontend/vite.config.js`.

## Routes

| Route | Page | Course requirement |
| ----- | ---- | ------------------ |
| `/` | Landing | Landing / Home |
| `/login` | Log in | Authentication |
| `/register` | Register | Authentication |
| `/dashboard` | Dashboard | Dashboard with charts |
| `/exercises` | Exercise library | List / Overview |
| `/exercises/:id` | Exercise details | Detail (dynamic route) |
| `/routines/new` | Routine builder | Form |
| `/workout` | Active workout | Extra page |
| `/profile` | Profile & settings | Extra page |
| `*` | Not found (404) | - |

## React features used

- **Components and props:** shared pieces such as `Button`, `InputField`,
  `ExerciseCard`, `StatCard` and `Modal` receive their data and callbacks as
  props.
- **Lists:** every list is rendered with `.map()` and a unique `key`.
- **Routing:** React Router with `NavLink` for navigation, a dynamic route
  `/exercises/:id` read with `useParams`, and a `*` route for the 404 page.
- **Hooks:** `useState`, `useEffect`, `useMemo`, `useRef`, plus a custom
  `useLocalStorage` hook.
- **Events:** `onClick`, `onChange` and `onSubmit` handlers throughout.
- **Controlled forms:** Login, Register, the routine form, the exercise form and
  the profile form are controlled inputs with validation and error messages.
- **Exercise library:** live search, filters by muscle group, equipment and
  difficulty, sorting, and add, edit and delete.
- **Dashboard:** a timed session and a manual log update the same history,
  counters, and charts. The charts are plain HTML/CSS
  (bars with inline heights, a `conic-gradient` doughnut); no chart library.
- **Demo sign-in:** the forms validate input without storing passwords. On login,
  “Remember me” stores the demo session in `localStorage`; otherwise it stays in
  `sessionStorage` for the tab. Registration starts a remembered demo session.
  There are no protected routes or password reset emails.
- **Dark mode:** the theme toggle and the profile page add a `dark` class to
  `<html>` and save the choice. "Match my device" follows the system setting.
- **Modal:** the popover dialogs from Phase 2 are now a React `Modal` component
  (Escape closes it, focus is trapped while open).

## Data and storage

Seed data lives in `frontend/src/data/` (`exercises.json`, `routines.json`,
`workouts.json`). On first use it is copied into `localStorage`; after that the
app reads and writes `localStorage`.

| Key | Holds |
| --- | ----- |
| `repwise.exercises` | Exercise library, including exercises you add |
| `repwise.routines` | Saved routines |
| `repwise.workouts` | Finished and manually logged workouts shown on the dashboard |
| `repwise.profile` | Profile and settings |
| `repwise.auth` | Demo session, in `localStorage` or `sessionStorage` |
| `repwise.theme` | `system`, `light` or `dark` |

To start again from the seed data, clear the site data for `localhost:3481` in
your browser (or delete your account from the profile page).

## Component structure

```text
frontend/
  index.html                Vite entry (fonts, favicon, early theme script)
  vite.config.js            React + Tailwind plugins, dev port 3481
  plugins/repwise.js        Tailwind plugin: glow-* utilities, `current` variant
  public/                   Static files (favicon, sample workout exports)
  src/
    main.jsx                Mounts the app inside BrowserRouter
    App.jsx                 Route table and theme class on <html>
    demoSession.js          Demo sign-in storage and logout
    utils.js, stats.js      Constants, validation helpers, dashboard calculations
    styles/input.css        Tailwind entry: theme tokens, dark mode, component classes
    data/                   Mock JSON: exercises, routines, workouts
    hooks/useLocalStorage.js
    layouts/
      PublicLayout.jsx      Navbar + page + Footer (landing)
      AppLayout.jsx         Sidebar, mobile header and menu (workout pages)
    components/
      Navbar, Sidebar, Footer, MobileMenu, Logo, AuthShell, FeatureCard
      Button, InputField, Switch, Modal, ThemeToggle, Icon, StickyBar
      ExerciseCard, ExerciseForm, FilterGroup, AddToRoutineForm
      RoutineExerciseRow, ExerciseProgressList
      StatCard, BarChart, DonutChart, DataTable, LogWorkoutForm
    pages/
      Landing, Login, Register, Dashboard, Exercises, ExerciseDetail,
      RoutineBuilder, Workout, Profile, NotFound
```

## Theme

The **Volt Rush** look: near-black and volt green, Kanit italic headings, Inter
body text. Colours, radii and fonts are defined once as design tokens in
`frontend/src/styles/input.css` and used through Tailwind utilities
(`bg-primary`, `text-ink-muted`, ...) and shared component classes
(`btn`, `card`, `field`, `badge`, ...). Tailwind is installed locally through
`@tailwindcss/vite`; there is no CDN.

## Other folders

```text
docs/         Course brief, phase plans, wireframes and mockups
backend/      Reserved for the Phase 4 mock API
tests/        Test cases and manual test evidence
deployment/   Environment and deployment instructions
```

## Accessibility checklist

Before submitting, check each page with Lighthouse, the axe DevTools extension,
and a keyboard-only walk-through, at both mobile and desktop widths.

## Documents

- [Phase 3 plan](docs/phase3-plan.md)
- [Course project brief](docs/SW302_Course%20ProjectFall2026.docx.pdf)
- [Environment setup](deployment/README.md)
- [Backend scope](backend/README.md)
- [Testing scope](tests/README.md)
