# RepWise — Fitness & Workout Planner

SW 302 · Fall 2026 · Phase 4 and final delivery

**[Open the live app](https://muhammad-a-foad72.github.io/Fitness-Workout-Planner/)** · Demo: `nour.adel@example.com` / `RepWise1`

## Bonus Features Implemented

| Track | Files | How to verify |
| --- | --- | --- |
| 1. Performance | `frontend/src/App.jsx`, `frontend/src/pages/Exercises.jsx`, `frontend/src/components/ExerciseCard.jsx`, `frontend/src/pages/Dashboard.jsx` | 1. Open Network → JS with caching disabled. 2. Reload Home, then log in and open Exercises. Watch the page bundles load separately. 3. In React Profiler open and cancel Edit; unchanged cards are memoized. [Lighthouse comparison](docs/bonus_performance.pdf) |
| 2. Hooks and URL state | `frontend/src/hooks/useDebounce.js`, `frontend/src/hooks/useLocalStorage.js`, `frontend/src/pages/Exercises.jsx` | 1. Type `squat`, select Legs, sort by difficulty. 2. Reload or copy the link. 3. Clear all, click Next, reload and verify page 2. |
| 3. Interactive UX | `frontend/src/components/ExerciseForm.jsx`, `frontend/src/context/Library.jsx`, `frontend/src/context/AppContext.jsx`, `frontend/src/components/ThemeToggle.jsx`, `frontend/src/components/Modal.jsx`, `frontend/src/pages/Exercises.jsx` | 1. Add exercise → Review a blank name, then enter Side Plank → Review → Add exercise. 2. Edit it, review and save. 3. With the library still open switch DevTools Network to Offline, confirm Delete and watch the card return with an error. Reconnect and delete. 4. Press Ctrl/Cmd+K to search, Esc to dismiss a dialog. Change theme and reload. |
| 4. Testing and deployment | `tests/form.test.jsx`, `tests/access.test.jsx`, `tests/library.test.jsx`, `tests/debounce.test.js`, `tests/exercise-navigation.test.jsx`, `.github/workflows/check.yml`, `deployment/README.md` | 1. Run the setup below, then `npm test`. 2. Compare the [test log](docs/bonus_testing.pdf) and [Actions](https://github.com/Muhammad-A-Foad72/Fitness-Workout-Planner/actions). 3. Open the live app above. |

## Run locally

For Docker and VPS hosting, see [Deploy with Dokploy](deployment/README.md#dokploy-on-a-vps). The image listens on port `8080` and exposes `/healthz`.

Install Node.js 24 and npm. From the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Visit http://localhost:3481 in a current browser. The [mock API](backend/README.md) starts automatically on first use of a private route. No additional process, environment variables or database are needed. To check a production build, stop the dev server and run:

```sh
npm test
npm run build
npm run preview
```

## Using RepWise

- Start at `/`, register at `/register` or use `/login`. This is a **single-profile simulation**: valid email format and an eight-character minimum password, no password storage or email delivery. Use sample data. Remember me persists login across browser restarts; otherwise it lasts for the tab.
- `/exercises` supports name search, muscle, difficulty and equipment filters, pagination, sorting and confirmed CRUD. `/exercises/:id` loads the selected record. Seed exercises have technique photos, instructions and safety tips. Custom entries use equipment icons. Exercises referenced by saved routines cannot be deleted.
- `/routines/new`: choose a day, add and order exercises, set targets and save. `/workout`: select a plan, check sets, adjust rest and finish. Only completed movements enter history. The active timer is page-local.
- `/dashboard`: log a workout manually, check seven-day minutes and muscle distribution, or export the whole history as CSV or JSON. Timed workouts estimate eight kcal per minute. `/profile` edits settings, switches themes, logs out or clears local data. Unknown paths show a recovery page.

## How it fits together

`frontend/src/main.jsx` mounts the router. `App.jsx` lazy-loads pages inside the layouts. `context/AppContext.jsx` shares the session and theme. `context/Library.jsx` shares exercises, routines, saving state and notifications. It keeps a snapshot for rollback. `services/exercises.js` calls the REST handlers in `services/mockApi.js`. `stats.js` derives chart data. Reusable controls and charts live in `components/`; Tailwind is installed locally and configured in `styles/input.css`.

The mock and hooks use `repwise.*` keys in browser storage. Clear site data to restore the seed library and example history. Data is specific to the browser and origin. [Deployment instructions](deployment/README.md) · [Test notes](tests/README.md)

## Team and demonstration roles

| Team member | Walkthrough |
| --- | --- |
| Mohamed | Landing, registration, login and dashboard |
| Muhammad Foad | Profile, theme and not-found flow |
| Ahmed Mohdaly | Library, exercise detail and CRUD |
| Omar Amgad | Routine builder, workout and timer |

## Submission

- [Six-page project report](docs/RepWise-report.pdf)
- [RepWise walkthrough in Egyptian Arabic (7m 57s)](docs/RepWise-demo.mp4)
- [Original English walkthrough referenced in the report](https://github.com/Muhammad-A-Foad72/Fitness-Workout-Planner/blob/92f1f00e419778e09c61c732c4e68b2985f4469d/docs/RepWise-demo.mp4) · [English captions for the original recording](https://github.com/Muhammad-A-Foad72/Fitness-Workout-Planner/blob/92f1f00e419778e09c61c732c4e68b2985f4469d/docs/RepWise-demo.srt)
- [Phase 3 plan](docs/phase3-plan.md) · [Earlier usability checks](tests/phase-2-testing.md)
- Exercise photos: [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), [Unlicense](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE), resized to WebP.
