import { http, HttpResponse, delay } from "msw";
import { setupWorker } from "msw/browser";
import seed from "../../../backend/data/exercises.json";
import { KEYS } from "../utils";

const path = `${import.meta.env.BASE_URL}api/exercises`;

async function handle({ request, params }) {
  await delay(350);
  if (!navigator.onLine) return HttpResponse.error();
  const list = JSON.parse(localStorage.getItem(KEYS.exercises)) ?? seed;
  const index = list.findIndex(item => item.id === params.id);
  if (params.id && index < 0) return new HttpResponse(null, { status: 404 });
  if (request.method === "GET") return HttpResponse.json(params.id ? list[index] : list);

  const updated = [...list];
  if (request.method === "DELETE") {
    updated.splice(index, 1);
  } else {
    const item = await request.json();
    if (!item.name?.trim() || !item.id) return new HttpResponse(null, { status: 400 });
    if (list.some((other, i) => i !== index && (other.id === item.id || other.name.toLowerCase() === item.name.toLowerCase()))) {
      return new HttpResponse(null, { status: 409 });
    }
    if (request.method === "POST") updated.push(item);
    else updated[index] = item;
  }
  localStorage.setItem(KEYS.exercises, JSON.stringify(updated));
  return HttpResponse.json(updated, { status: request.method === "POST" ? 201 : 200 });
}

const worker = setupWorker(http.get(path, handle), http.get(`${path}/:id`, handle),
  http.post(path, handle), http.put(`${path}/:id`, handle), http.delete(`${path}/:id`, handle));

export function start() {
  return worker.start({ quiet: true, onUnhandledRequest: "bypass", serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` } });
}
