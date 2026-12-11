import { isApiEnabled, request } from './api';

// DEMO ONLY. Without a backend, the temporary admin login is checked in the
// browser against a SHA-256 hash from .env.local (VITE_ADMIN_DEMO_HASH), so the
// ID and password never appear in the source code or in Git. A browser-side
// check can be bypassed by anyone with dev tools: replace it with the backend
// login (POST /api/admin/auth/login, hashed passwords in MongoDB, signed
// tokens) before production.

const SESSION_HOURS = 8;

const toHex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

const sha256 = async (text) => {
  if (!window.crypto?.subtle) {
    throw new Error('Admin login needs a secure connection (HTTPS or localhost).');
  }
  const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return toHex(new Uint8Array(digest));
};

const demoLogin = async (adminId, password) => {
  const expected = (import.meta.env.VITE_ADMIN_DEMO_HASH || '').trim().toLowerCase();
  if (!expected) {
    throw new Error('Admin login is not configured. Add VITE_ADMIN_DEMO_HASH to .env.local (see .env.example).');
  }

  const hash = await sha256(`driftholic-admin:${adminId}:${password}`);
  if (hash !== expected) throw new Error('Invalid admin ID or password.');

  return {
    token: `demo-${toHex(window.crypto.getRandomValues(new Uint8Array(24)))}`,
    adminId,
    isDemo: true,
    expiresAt: Date.now() + SESSION_HOURS * 60 * 60 * 1000
  };
};

export const loginAdmin = async (adminId, password) => {
  if (!isApiEnabled) return demoLogin(adminId, password);

  // Expected response: { token, admin: { adminId }, expiresAt }
  const data = await request('/api/admin/auth/login', {
    method: 'POST',
    body: { adminId, password }
  });
  return {
    token: data.token,
    adminId: data.admin?.adminId || adminId,
    isDemo: false,
    expiresAt: data.expiresAt || Date.now() + SESSION_HOURS * 60 * 60 * 1000
  };
};

export const logoutAdmin = async () => {
  if (!isApiEnabled) return;
  try {
    await request('/api/admin/auth/logout', { method: 'POST' });
  } catch (e) {
    // The local session is cleared either way.
  }
};

export const isSessionValid = (session) => Boolean(session?.token && session.expiresAt > Date.now());
