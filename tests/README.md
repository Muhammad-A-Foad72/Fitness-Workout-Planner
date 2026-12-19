# RepWise — Tests & Verification

## Phase 4

In `frontend/`, run `npm ci` and `npm test` with Node 24. Vitest discovers the four test files in this folder. They cover validation and review, private routing, debounced input, load retry and optimistic rollback. See [the recorded test output](../docs/bonus_testing.pdf).

Chrome walkthrough: register, edit profile, log out, return through a protected link, filter and refresh, add a movement to a routine, exercise CRUD with an offline delete, reorder a new routine, complete sets, log a manual workout and inspect the JSON download. Switch theme, refresh, open the mobile drawer and visit an unknown URL. See [the demo](../docs/RepWise-demo.mp4).

This directory records responsive and accessibility verification evidence.

## Phase 2 (static HTML + Tailwind prototype)

- **[Phase 2 UI Verification & Manual Test Report](phase-2-testing.md)** — scope, observed Lighthouse results, responsive screenshot review, Role C source review, open checks, limitations and discussion reminders.
- **[Evidence images](evidence/)** — local screenshots provided during the review. See the evidence table inside the report for file descriptions.

**Important:** Entries marked `Observed` are limited to supplied screenshots or code inspection. `User-reported` results are not independently reproduced. Entries marked `Needs verification` must not be presented as passed tests. Update the report after running those cases and documenting actual results.

The Phase 2 prototype was static: JavaScript-driven behaviors and persistent backend data were intentionally out of scope. The Phase 2 pages were replaced by the React app in Phase 3, so the report describes the prototype as it was then.

## Phase 3 (React app)

Automated tests are out of scope for Phase 3. Add manual test cases and evidence for the React pages here.
