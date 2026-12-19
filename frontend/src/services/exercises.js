let ready;

export async function requestExercises(method = "GET", id, item) {
  // Load the browser mock only when a private page needs data.
  if (!ready) ready = import("./mockApi").then(api => api.start()).catch(error => {
    ready = null;
    throw error;
  });
  await ready;
  const path = `${import.meta.env.BASE_URL}api/exercises`;
  const response = await fetch(id ? `${path}/${encodeURIComponent(id)}` : path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (response.status === 404 && id && method === "GET") return null;
  if (!response.ok) throw new Error(`Exercise request failed (${response.status})`);
  return response.json();
}
