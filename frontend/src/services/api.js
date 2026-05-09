import axios from 'axios'

/**
 * Axios API Instance
 *
 * All API calls go through this configured axios instance.
 * The request interceptor automatically adds the JWT token
 * to every request's Authorization header.
 */
const api = axios.create({
  baseURL: '/',  // Vite proxy forwards to http://localhost:8080 (API Gateway)
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Request Interceptor ─────────────────────────────────────────────────────
// Runs before every request - adds Authorization header with JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('fruitdash_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response Interceptor ────────────────────────────────────────────────────
// Runs after every response - handles 401 Unauthorized (token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and reload
      localStorage.removeItem('fruitdash_token')
      localStorage.removeItem('fruitdash_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ─── Auth API Calls ───────────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
}

// ─── Inventory API Calls ──────────────────────────────────────────────────────
export const inventoryApi = {
  getAll: () => api.get('/inventory'),
  getById: (id) => api.get(`/inventory/${id}`),
  add: (data) => api.post('/inventory', data),
  update: (id, data) => api.put(`/inventory/${id}`, data),
  delete: (id) => api.delete(`/inventory/${id}`),
}

// ─── Order API Calls ──────────────────────────────────────────────────────────
export const orderApi = {
  placeOrder: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getAllOrders: () => api.get('/orders/all'),
}

export default api
