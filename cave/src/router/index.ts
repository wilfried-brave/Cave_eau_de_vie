// ═══════════════════════════════════════════════════════════
//  Router Vue — Cave Eau de Vie
//  Guards : requiresAuth → redirige vers /login si non connecté
//           guestOnly   → redirige vers /account si déjà connecté
// ═══════════════════════════════════════════════════════════
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  // ── Pages publiques ──────────────────────────────────────
  { path: '/',                name: 'Home',       component: () => import('@/views/HomeView.vue') },
  { path: '/catalogue',       name: 'Catalogue',  component: () => import('@/views/CatalogueView.vue') },
  { path: '/produit/:id',     name: 'Product',    component: () => import('@/views/ProductView.vue') },
  { path: '/coffrets',        name: 'Coffrets',   component: () => import('@/views/CoffretsView.vue') },
  { path: '/blog',            name: 'Blog',       component: () => import('@/views/BlogView.vue') },
  { path: '/contact',         name: 'Contact',    component: () => import('@/views/ContactView.vue') },
  { path: '/cart',            name: 'Cart',       component: () => import('@/views/CartView.vue') },
  { path: '/faq',             name: 'FAQ',        component: () => import('@/views/FaqView.vue') },
  { path: '/about',           name: 'About',      component: () => import('@/views/AboutView.vue') },

  // ── Auth (guestOnly) ─────────────────────────────────────
  { path: '/login',    name: 'Login',    component: () => import('@/views/auth/LoginView.vue'),    meta: { guestOnly: true } },
  { path: '/register', name: 'Register', component: () => import('@/views/auth/RegisterView.vue'), meta: { guestOnly: true } },

  // ── Zone privée (requiresAuth) ───────────────────────────
  { path: '/account',           name: 'Account',   component: () => import('@/views/AccountView.vue'),  meta: { requiresAuth: true } },
  { path: '/account/orders',    name: 'Orders',    component: () => import('@/views/OrdersView.vue'),   meta: { requiresAuth: true } },
  { path: '/account/addresses', name: 'Addresses', component: () => import('@/views/AddressesView.vue'),meta: { requiresAuth: true } },
  { path: '/checkout',          name: 'Checkout',  component: () => import('@/views/CheckoutView.vue'), meta: { requiresAuth: true } },
  { path: '/favoris',           name: 'Favoris',   component: () => import('@/views/FavorisView.vue'),  meta: { requiresAuth: true } },

  // ── 404 ──────────────────────────────────────────────────
  { path: '/:pathMatch(.*)*',   name: 'NotFound',  component: () => import('@/views/NotFoundView.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Scroll en haut à chaque navigation
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
})

// ── Guards ────────────────────────────────────────────────────
router.beforeEach((to) => {
  const auth = useAuthStore()

  // Page protégée → non connecté → rediriger vers login
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'Login', query: { redirect: to.fullPath } }
  }

  // Page réservée aux non-connectés → déjà connecté → rediriger
  if (to.meta.guestOnly && auth.isAuthenticated) {
    return { name: 'Account' }
  }
})

export default router