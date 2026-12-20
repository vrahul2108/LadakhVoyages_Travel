// All calls to the Ladakh Voyages backend.
// Development: vite.config.js proxies /api to http://localhost:8000.
// Production: set VITE_API_URL (e.g. https://api.ladakhvoyages.com) in frontend/.env.production.
const API_BASE = import.meta.env.VITE_API_URL || '';
const ADMIN_KEY = 'lv-admin-key';

async function request(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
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

const json = (method, body) => ({ method, body: JSON.stringify(body) });

// ---------------------------------------------------------------- public website
export const api = {
  packages: () => request('/api/packages'),
  package: code => request(`/api/packages/${encodeURIComponent(code)}`),
  vehicleTypes: () => request('/api/vehicle-types'),
  routeCategories: () => request('/api/route-categories'),
  routes: (params = {}) => request('/api/routes?' + new URLSearchParams(params)),
  route: code => request(`/api/routes/${encodeURIComponent(code)}`),
  quote: body => request('/api/quote', json('POST', body)),
  createInquiry: body => request('/api/inquiries', json('POST', body)),
};

// ---------------------------------------------------------------- admin panel
export const adminKey = {
  get: () => sessionStorage.getItem(ADMIN_KEY) || '',
  set: k => sessionStorage.setItem(ADMIN_KEY, k),
  clear: () => sessionStorage.removeItem(ADMIN_KEY),
};
const admin = (path, options = {}) =>
  request('/api/admin' + path, { ...options, headers: { 'X-Admin-Key': adminKey.get() } });

export const adminApi = {
  check: key => request('/api/admin/check', { headers: { 'X-Admin-Key': key } }),
  stats: () => admin('/stats'),
  inquiries: (params = {}) => admin('/inquiries?' + new URLSearchParams(params)),
  updateInquiry: (ref, body) => admin(`/inquiries/${ref}`, json('PATCH', body)),
  packages: () => admin('/packages'),
  package: code => admin(`/packages/${encodeURIComponent(code)}`),
  createPackage: body => admin('/packages', json('POST', body)),
  updatePackage: (code, body) => admin(`/packages/${encodeURIComponent(code)}`, json('PUT', body)),
  deletePackage: code => admin(`/packages/${encodeURIComponent(code)}`, { method: 'DELETE' }),
  routes: (params = {}) => admin('/routes?' + new URLSearchParams(params)),
  createRoute: body => admin('/routes', json('POST', body)),
  updateRoute: (code, body) => admin(`/routes/${encodeURIComponent(code)}`, json('PUT', body)),
  deleteRoute: code => admin(`/routes/${encodeURIComponent(code)}`, { method: 'DELETE' }),
  vehicles: () => admin('/vehicle-types'),
  updateVehicle: (code, body) => admin(`/vehicle-types/${code}`, json('PUT', body)),
  // multipart upload: let the browser set the Content-Type boundary
  uploadImage: async file => {
    const form = new FormData(); form.append('file', file);
    const res = await fetch(API_BASE + '/api/admin/uploads', { method: 'POST', body: form, headers: { 'X-Admin-Key': adminKey.get() } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || 'Upload failed');
    return data.url;
  },
};

export const formatINR = n => (n == null ? '' : '₹' + Number(n).toLocaleString('en-IN'));

// "Enquire" buttons call this to preselect a package in the inquiry form.
export function selectPackageInForm(code, vehicle) {
  window.dispatchEvent(new CustomEvent('lv:select-package', { detail: { code, vehicle } }));
  document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
}
