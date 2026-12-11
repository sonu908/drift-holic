import { v4 as uuidv4 } from 'uuid';
import { isApiEnabled, request } from './api';

// Product data access. Demo mode keeps the catalogue in the browser (saved by
// redux-persist); API mode calls the backend. Expected endpoints:
//   GET    /api/products                 public catalogue
//   POST   /api/admin/products           create (admin token)
//   PATCH  /api/admin/products/:id       update (admin token)
//   DELETE /api/admin/products/:id       delete (admin token)

// Returns the catalogue from the API, or null in demo mode (use local data).
export const fetchProducts = async () => (isApiEnabled ? request('/api/products') : null);

export const createProduct = async (product) => (isApiEnabled
  ? request('/api/admin/products', { method: 'POST', body: product })
  : { ...product, id: uuidv4() });

export const updateProduct = async (id, updates) => (isApiEnabled
  ? request(`/api/admin/products/${id}`, { method: 'PATCH', body: updates })
  : { id, ...updates });

export const deleteProduct = async (id) => {
  if (isApiEnabled) await request(`/api/admin/products/${id}`, { method: 'DELETE' });
  return id;
};
