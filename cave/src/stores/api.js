/**
 * ═══════════════════════════════════════════════════════════
 *  Cave Eau de Vie — Service API (Axios)
 *
 *  CONFIG :
 *  Créez un fichier .env à la racine du projet :
 *    VITE_API_URL=http://localhost:3000/api
 *
 *  Tous les endpoints sont documentés et prêts à l'emploi.
 *  Les stores utilisent des mocks en attendant le backend.
 * ═══════════════════════════════════════════════════════════
 */
import axios from 'axios'

// ── URL de base ───────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// ── Instance Axios ────────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
})

// ── Intercepteur REQUEST — injecte le token JWT ───────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('edv_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ── Intercepteur RESPONSE — gestion erreurs + refresh JWT ────
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config

    // Token expiré (401) → essayer de le rafraîchir
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refreshToken = localStorage.getItem('edv_refresh_token')
        const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken })
        localStorage.setItem('edv_token', data.token)
        original.headers.Authorization = `Bearer ${data.token}`
        return api(original)
      } catch {
        // Refresh échoué → vider la session
        localStorage.removeItem('edv_token')
        localStorage.removeItem('edv_refresh_token')
        localStorage.removeItem('edv_user')
        window.location.href = '/login'
      }
    }

    // Message d'erreur normalisé
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Une erreur inattendue est survenue'

    return Promise.reject({ ...error, message })
  }
)

// ═══════════════════════════════════════════════════════════
//  SERVICES — un objet par domaine
// ═══════════════════════════════════════════════════════════

// ── AUTH ──────────────────────────────────────────────────────
export const authService = {
  /** POST /auth/login          { email, password } → { token, refreshToken, user } */
  login:          (credentials) => api.post('/auth/login', credentials),
  /** POST /auth/register       { name, email, password, phone } → { user } */
  register:       (userData)    => api.post('/auth/register', userData),
  /** POST /auth/logout         { refreshToken } */
  logout:         (refreshToken) => api.post('/auth/logout', { refreshToken }),
  /** POST /auth/refresh        { refreshToken } → { token } */
  refreshToken:   (token)       => api.post('/auth/refresh', { refreshToken: token }),
  /** POST /auth/forgot         { email } */
  forgotPassword: (email)       => api.post('/auth/forgot-password', { email }),
  /** POST /auth/reset          { token, newPassword } */
  resetPassword:  (token, pwd)  => api.post('/auth/reset-password', { token, newPassword: pwd }),
  /** GET  /auth/me             → user courant */
  getMe:          ()            => api.get('/auth/me'),
}

// ── PRODUITS ──────────────────────────────────────────────────
export const productService = {
  /**
   * GET /products
   * Params disponibles : { page, limit, type, categorie, sort, q, minPrice, maxPrice }
   * Exemples :
   *   productService.getAll({ type: 'rouge', page: 1, limit: 12 })
   *   productService.getAll({ q: 'bordeaux', sort: 'prix_asc' })
   */
  getAll:      (params = {}) => api.get('/products', { params }),
  /** GET /products/featured   → 4-6 produits homepage */
  getFeatured: ()            => api.get('/products/featured'),
  /** GET /products/new        → nouveautés (30 derniers jours) */
  getNew:      ()            => api.get('/products/new'),
  /** GET /products/promo      → produits en promotion */
  getPromo:    ()            => api.get('/products/promo'),
  /** GET /products/:id        → détail produit complet */
  getById:     (id)          => api.get(`/products/${id}`),
  /** GET /products/:id/related → produits similaires */
  getRelated:  (id)          => api.get(`/products/${id}/related`),
  /** GET /products/categories → liste { id, label, slug, count } */
  getCategories: ()          => api.get('/products/categories'),
}

// ── PANIER ────────────────────────────────────────────────────
export const cartService = {
  /** GET    /cart                        → panier utilisateur connecté */
  get:        ()                   => api.get('/cart'),
  /** POST   /cart/add   { productId, quantity } */
  addItem:    (productId, qty = 1) => api.post('/cart/add', { productId, quantity: qty }),
  /** PUT    /cart/update { productId, quantity } */
  updateItem: (productId, qty)     => api.put('/cart/update', { productId, quantity: qty }),
  /** DELETE /cart/remove/:id */
  removeItem: (productId)          => api.delete(`/cart/remove/${productId}`),
  /** DELETE /cart/clear */
  clear:      ()                   => api.delete('/cart/clear'),
}

// ── COMMANDES ─────────────────────────────────────────────────
export const orderService = {
  /** GET  /orders              → historique */
  getAll:  ()          => api.get('/orders'),
  /** GET  /orders/:id          → détail */
  getById: (id)        => api.get(`/orders/${id}`),
  /**
   * POST /orders
   * Body : { items, shippingAddress, paymentMethod }
   * Retour : { orderId, total, status }
   */
  create:  (orderData) => api.post('/orders', orderData),
  /** POST /orders/:id/cancel */
  cancel:  (id)        => api.post(`/orders/${id}/cancel`),
}

// ── UTILISATEUR ───────────────────────────────────────────────
export const userService = {
  /** GET    /users/profile */
  getProfile:    ()        => api.get('/users/profile'),
  /** PUT    /users/profile      { name, email, phone } */
  updateProfile: (data)    => api.put('/users/profile', data),
  /** PUT    /users/password     { oldPassword, newPassword } */
  changePassword:(data)    => api.put('/users/password', data),
  /** GET    /users/addresses */
  getAddresses:  ()        => api.get('/users/addresses'),
  /** POST   /users/addresses    { street, city, label } */
  addAddress:    (address) => api.post('/users/addresses', address),
  /** DELETE /users/addresses/:id */
  deleteAddress: (id)      => api.delete(`/users/addresses/${id}`),
  /** GET    /users/favorites */
  getFavorites:  ()        => api.get('/users/favorites'),
  /** POST   /users/favorites/:id */
  addFavorite:   (id)      => api.post(`/users/favorites/${id}`),
  /** DELETE /users/favorites/:id */
  removeFavorite:(id)      => api.delete(`/users/favorites/${id}`),
}

// ── NEWSLETTER ────────────────────────────────────────────────
export const newsletterService = {
  /** POST /newsletter/subscribe  { email } */
  subscribe: (email) => api.post('/newsletter/subscribe', { email }),
}

// ── AVIS ──────────────────────────────────────────────────────
export const reviewService = {
  /** GET  /products/:id/reviews */
  getByProduct: (productId)       => api.get(`/products/${productId}/reviews`),
  /** POST /products/:id/reviews  { rating (1-5), comment } */
  create:       (productId, data) => api.post(`/products/${productId}/reviews`, data),
}

export default api