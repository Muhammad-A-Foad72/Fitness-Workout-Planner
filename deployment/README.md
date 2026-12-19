# GitHub Pages

Live: https://muhammad-a-foad72.github.io/Fitness-Workout-Planner/

In Settings → Pages select GitHub Actions. `.github/workflows/check.yml` runs `npm ci`, the production build and `npm test` from `frontend/` using Node 24 on pushes and pull requests. Successful pushes to `main` publish `frontend/dist` to Pages.

The build uses `--base /Fitness-Workout-Planner/`. Vite's `BASE_URL` also scopes React Router, preview images and the mock worker. Pages serves `404.html` (a copy of `index.html`) on direct nested URLs. The initial HTTP status there is 404; React renders the requested page. Normal in-app links use client-side routing.

To reproduce a root-hosted build locally, use `npm run build` then `npm run preview` in `frontend/`. Open http://localhost:3481. Do not open the HTML as a file.
