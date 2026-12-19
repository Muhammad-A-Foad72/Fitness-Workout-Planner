# Browser mock API

Run `npm ci` and `npm run dev` in `frontend/`. The React app registers Mock Service Worker on localhost or HTTPS. Its generated worker is `frontend/public/mockServiceWorker.js`. No separate server is needed.

`frontend/src/services/mockApi.js` serves the following relative to the app base path, after a 350 ms delay:

| Request | Result |
| --- | --- |
| `GET api/exercises` | Stored collection or `data/exercises.json` |
| `GET api/exercises/:id` | Matching record or 404 |
| `POST api/exercises` | Insert a record, return updated list (201) |
| `PUT api/exercises/:id` | Replace a record and return the list |
| `DELETE api/exercises/:id` | Delete a record and return the list |

Writes persist in `repwise.exercises`. Duplicate IDs or names return 409. Setting the browser offline simulates connection loss. `data/routines.json` and `data/workouts.json` separately seed local plans and history. This API runs inside the browser; it is not a shared remote database.
