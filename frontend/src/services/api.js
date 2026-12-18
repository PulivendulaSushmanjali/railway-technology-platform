const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('railtech_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: 'Unable to parse server response.',
  }));

  if (!response.ok || payload.success === false) {
    const err = new Error(payload.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.details = payload.errors;
    throw err;
  }

  return payload;
}

export const api = {
  getOverview: () => request('/overview'),

  getTechnologies: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/technologies${qs ? `?${qs}` : ''}`);
  },
  getTechnology: (idOrSlug) => request(`/technologies/${encodeURIComponent(idOrSlug)}`),
  createTechnology: (body) => request('/technologies', { method: 'POST', body: JSON.stringify(body) }),
  updateTechnology: (id, body) => request(`/technologies/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteTechnology: (id) => request(`/technologies/${id}`, { method: 'DELETE' }),

  getIndiaProgress: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/india-progress${qs ? `?${qs}` : ''}`);
  },
  createIndiaProgress: (body) => request('/india-progress', { method: 'POST', body: JSON.stringify(body) }),
  updateIndiaProgress: (id, body) => request(`/india-progress/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteIndiaProgress: (id) => request(`/india-progress/${id}`, { method: 'DELETE' }),

  getFutureInnovations: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/future-innovations${qs ? `?${qs}` : ''}`);
  },
  createFutureInnovation: (body) => request('/future-innovations', { method: 'POST', body: JSON.stringify(body) }),
  updateFutureInnovation: (id, body) => request(`/future-innovations/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteFutureInnovation: (id) => request(`/future-innovations/${id}`, { method: 'DELETE' }),

  getResearch: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/research${qs ? `?${qs}` : ''}`);
  },
  createResearch: (body) => request('/research', { method: 'POST', body: JSON.stringify(body) }),
  updateResearch: (id, body) => request(`/research/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteResearch: (id) => request(`/research/${id}`, { method: 'DELETE' }),

  getAnalytics: () => request('/analytics'),
  runPrediction: (body) => request('/analytics/predict', { method: 'POST', body: JSON.stringify(body) }),

  submitFeedback: (body) => request('/feedback', { method: 'POST', body: JSON.stringify(body) }),
  getFeedback: () => request('/feedback'),
  updateFeedbackStatus: (id, status) =>
    request(`/feedback/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteFeedback: (id) => request(`/feedback/${id}`, { method: 'DELETE' }),

  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/auth/me'),
};
