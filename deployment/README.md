# Deploy RepWise

## Dokploy on a VPS

1. Point a dedicated hostname (for example `fitness.example.com`) at the VPS. Create an **Application** in a Dokploy project.
2. Select the GitHub repository `Muhammad-A-Foad72/Fitness-Workout-Planner`, branch `main`, or use the Git source `https://github.com/Muhammad-A-Foad72/Fitness-Workout-Planner.git`.
3. Choose **Dockerfile** as the build type. Set the build path to `/` (repository root), Dockerfile path to `Dockerfile` and Docker context to `.`. Leave the build stage empty. The build needs both `frontend/` and `backend/data/`.
4. In **Domains**, set your hostname, path `/`, container port **8080**, and enable HTTPS with Let's Encrypt. Dokploy terminates TLS and routes HTTP to Nginx internally. No host port mapping is needed. Use HTTPS for the browser service worker.
5. Deploy. Visit `https://<your-host>/healthz` (HTTP 200), then sign in and reload `/exercises/plank` to verify routing and mock data. Use the Docker health check or configure an HTTP health probe at `/healthz` on port 8080.

The build uses Node 24 and copies only the compiled site into an unprivileged Nginx image. No runtime environment variables, volumes, database, or API containers are required. The demo stores data in each browser, scoped to the hostname. Moving from GitHub Pages to a new domain starts a separate local profile.

### Test the container locally

From the repository root, with the Vite server stopped:

```sh
docker build -t repwise:phase4 .
docker run --rm -p 127.0.0.1:3481:8080 repwise:phase4
```

Open http://localhost:3481. The container serves the app at `/` and falls back to `index.html` for React Router deep links.

## GitHub Pages

Live: https://muhammad-a-foad72.github.io/Fitness-Workout-Planner/

In Settings → Pages select GitHub Actions. `.github/workflows/check.yml` runs `npm ci`, the production build and `npm test` from `frontend/` using Node 24 on pushes and pull requests. Successful pushes to `main` publish `frontend/dist` to Pages.

The build uses `--base /Fitness-Workout-Planner/`. Vite's `BASE_URL` also scopes React Router, preview images and the mock worker. Pages serves `404.html` (a copy of `index.html`) on direct nested URLs. The initial HTTP status there is 404; React renders the requested page. Normal in-app links use client-side routing.

To reproduce a root-hosted build locally, use `npm run build` then `npm run preview` in `frontend/`. Open http://localhost:3481. Do not open the HTML as a file.
