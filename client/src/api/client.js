// Thin fetch wrapper for the Express API.
// In dev, Vite proxies /api → http://localhost:5000 (see vite.config.js).
// In production, serve the built client from Express or set VITE_API_URL.

const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export const api = {
  submitEnquiry: (payload) =>
    request('/api/enquiries', { method: 'POST', body: JSON.stringify(payload) }),
  getTracks: () => request('/api/tracks'),
};
