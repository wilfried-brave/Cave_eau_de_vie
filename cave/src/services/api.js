// ============================================================
// src/services/api.js
// Instance Axios centrale pour tous les appels vers le backend.
// ============================================================

import axios from 'axios'
import router from '@/router'

// ── Instance Axios ────────────────────────────────────────────
const api = axios.create({
  baseURL:         import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true,   // Envoie les cookies httpOnly (refreshToken)
  timeout:         10000,  // 10 secondes max par requête
  headers: {
    'Content-Type': 'application/json',
  },
})

// ── Intercepteur REQUEST ──────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── Intercepteur RESPONSE (Refresh Token Logic) ───────────────
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    error ? prom.reject(error) : prom.resolve(token)
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/refresh')
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest)
          })
          .catch((err) => Promise.reject(err))
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const response = await api.post('/auth/refresh')
        const { accessToken } = response.data.data
        localStorage.setItem('accessToken', accessToken)
        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        processQueue(null, accessToken)
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        localStorage.removeItem('accessToken')
        router.push('/login?session=expired')
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    const message =
      error.response?.data?.message ||
      error.response?.data?.error   ||
      error.message                 ||
      'Une erreur est survenue.'

    const enrichedError = new Error(message)
    enrichedError.status = error.response?.status
    enrichedError.data = error.response?.data

    return Promise.reject(enrichedError)
  }
)

// ── SERVICES EXPORTÉS (Indispensables pour tes stores) ────────

/**
 * Service pour la gestion du Panier (Cart)
 */
export const cartService = {
  get: () => api.get('/cart'),
  addItem: (productId, quantity) => api.post('/cart/items', { productId, quantity }),
  removeItem: (productId) => api.delete(`/cart/items/${productId}`),
  updateItem: (productId, quantity) => api.patch(`/cart/items/${productId}`, { quantity }),
  clear: () => api.delete('/cart'),
}

/**
 * Service pour l'Authentification (Auth)
 */
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
}

// Export de l'instance par défaut au cas où
export default api