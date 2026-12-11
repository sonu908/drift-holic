// Thin client for the future Node.js / Express / MongoDB Atlas backend.
// When VITE_API_URL is empty the app runs as a browser-only demo and the
// services below fall back to local data instead of calling the API.

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const isApiEnabled = Boolean(API_URL);

let getToken = () => null;

// The store registers how to read the admin session token (see store.js).
export const setTokenProvider = (provider) => {
  getToken = provider;
};

export const request = async (path, { method = 'GET', body } = {}) => {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
};
