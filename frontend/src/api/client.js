// API base URL: set VITE_API_URL in Vercel to your Render backend URL
// e.g. https://sahakar-gig-backend.onrender.com
export const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export async function request(path, options = {}) {
  const token = localStorage.getItem('authToken');
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  health: () => request('/api/health'),
  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (payload) =>
    request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getCustomerJobs: () => request('/api/jobs/customer'),
  createJob: (payload) =>
    request('/api/jobs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getWorkers: () => request('/api/worker/'),
  updateWorkerStatus: (isOnline) =>
    request('/api/worker/status', {
      method: 'PATCH',
      body: JSON.stringify({ isOnline }),
    }),
  getSocieties: () => request('/api/society/'),
};