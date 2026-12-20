// src/api.js  — small helper for calling the Ladakh Voyages backend.
//
// In development, vite.config.js proxies /api to http://localhost:8000, so API_BASE stays empty.
// In production set VITE_API_URL (e.g. https://api.ladakhvoyages.com) in frontend/.env.production.
const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // 422 => { detail, errors: [{ field, message }] }   other errors => { detail }
    const error = new Error(data.detail || 'Something went wrong. Please try again.');
    error.status = res.status;
    error.fields = Object.fromEntries((data.errors || []).map(e => [e.field, e.message]));
    throw error;
  }
  return data;
}

export const api = {
  packages: () => request('/api/packages'),
  package: code => request(`/api/packages/${encodeURIComponent(code)}`),
  vehicleTypes: () => request('/api/vehicle-types'),
  routeCategories: () => request('/api/route-categories'),
  routes: (params = {}) => request('/api/routes?' + new URLSearchParams(params)),
  route: code => request(`/api/routes/${encodeURIComponent(code)}`),
  quote: body => request('/api/quote', { method: 'POST', body: JSON.stringify(body) }),
  createInquiry: body => request('/api/inquiries', { method: 'POST', body: JSON.stringify(body) }),
};

export const formatINR = n => (n == null ? '' : '₹' + Number(n).toLocaleString('en-IN'));
