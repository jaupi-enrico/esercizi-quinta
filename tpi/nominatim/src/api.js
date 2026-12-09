// Base URL letto da .env (VITE_NOMINATIM_URL)
const BASE_URL = import.meta.env.VITE_NOMINATIM_URL;

async function request(path, params) {
  const url = new URL(path, BASE_URL);
  url.search = new URLSearchParams({ format: 'jsonv2', ...params });

  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Errore HTTP ${res.status}`);
  return res.json();
}

// Ricerca testuale -> lista di luoghi
export function search(query, limit = 10) {
  return request('/search', { q: query, limit, addressdetails: 1 });
}
