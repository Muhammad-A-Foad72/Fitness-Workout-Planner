# Environment setup

Use a current Node.js LTS release with npm.

```sh
cd frontend
npm install
npm run dev       # development server on http://localhost:3481
npm run build     # production build into frontend/dist
npm run preview   # serve the production build on port 3481
```

The app is a single-page application with client-side routing. If it is
published, the host must serve `index.html` for every path so that routes such
as `/exercises/plank` work on reload.

No backend, environment secrets or database are needed for Phase 3. The build
output (`frontend/dist`) is excluded from Git.
