// ─────────────────────────────────────────────────────────────────────────────
// API client — all backend calls centralized here.
// Reads/writes JWT from localStorage. Surfaces structured errors to callers.
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

const getToken = () => localStorage.getItem('df_token');
const setToken = (t) => localStorage.setItem('df_token', t);
const clearToken = () => localStorage.removeItem('df_token');

const request = async (path, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  let data;
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await res.json().catch(() => ({}));
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.code = data?.code;
    throw err;
  }
  return data;
};

export const api = {
  // ── Auth ──
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  signup: (name, email, password) =>
    request('/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  me: () => request('/auth/me'),

  // ── Projects ──
  listProjects: () => request('/project'),
  createProject: (payload) =>
    request('/project/create', { method: 'POST', body: JSON.stringify(payload) }),
  generateProject: (projectId) =>
    request('/project/generate', { method: 'POST', body: JSON.stringify({ projectId }) }),
  getProject: (id) => request(`/project/${id}`),
  deleteProject: (id) => request(`/project/${id}`, { method: 'DELETE' }),

  // ── Download ──
  downloadUrl: (id) => {
    const token = getToken();
    return `${BASE_URL}/download/${id}${token ? `?_=${Date.now()}` : ''}`;
  },
  download: (id) => request(`/download/${id}`),

  // ── Token helpers ──
  setToken,
  clearToken,
  getToken,
};
