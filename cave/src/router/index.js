// ============================================================
// src/router/index.js
// Configuration du routeur Vue Router avec guards d'auth.
//
// Guards :
//   - requiresAuth : redirige vers /login si non connecté
//   - requiresGuest : redirige vers /account si déjà connecté
//   - requiresAdmin : redirige vers / si pas admin
//
// La session est restaurée UNE SEULE FOIS au premier chargement
// (appel GET /api/auth/me avec le token localStorage).
// ============================================================

import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import path from 'node:path'

// ── Imports des vues (lazy loading pour meilleures perfs) ─────
const HomeView      = () => import('@/views/HomeView.vue')
const LoginView     = () => import('@/views/auth/LoginView.vue')
const RegisterView  = () => import('@/views/auth/RegisterView.vue')
const AccountView   = () => import('@/views/AccountView.vue')
const CatalogueView = () => import('@/views/CatalogueView.vue')
const CoffretsView  = () => import('@/views/CoffretsView.vue')
const CarteView     = () => import('@/views/CartView.vue')
const CheckoutView  = () => import('@/views/CheckoutView.vue')
const ContactView   = () => import('@/views/ContactView.vue')
const FaqView       = () => import('@/views/FaqView.vue')
const AdresseView   = () => import('@/views/AddressesView.vue')
const OrdersView    = () => import('@/views/OrdersView.vue')
const FavorisView   = () => import('@/views/FavorisView.vue')   
// ── Définition des routes ─────────────────────────────────────
const routes = [
  // ── Routes publiques ───────────────────────────────────────
  { path: '/',           name: 'home',      component: HomeView      },
  { path: '/catalogue',  name: 'catalogue', component: CatalogueView },
  { path: '/coffrets',   name: 'coffrets',  component: CoffretsView  },
  { path: '/carte',      name: 'carte',     component: CarteView     },
  { path: '/contact',    name: 'contact',   component: ContactView   },
  { path: '/faq',        name: 'faq',       component: FaqView       },

  // ── Routes invité seulement (non connecté) ──────────────────
  {
    path:      '/login',
    name:      'login',
    component: LoginView,
    meta:      { requiresGuest: true }, // Si déjà connecté → /account
  },
  {
    path:      '/register',
    name:      'register',
    component: RegisterView,
    meta:      { requiresGuest: true },
  },

  // ── Routes protégées (connexion requise) ────────────────────
  {
    path:      '/account',
    name:      'account',
    component: AccountView,
    meta:      { requiresAuth: true },
  },
  {
    path:      '/account/addresses',
    name:      'addresses',
    component: AdresseView,
    meta:      { requiresAuth: true },
  },
  {
path:      '/account/orders',
    name:      'orders',
    component: OrdersView,
    meta:      { requiresAuth: true },
  },
  {
    path:      '/account/favoris',
    name:      'favoris',
    component: FavorisView,
    meta:      { requiresAuth: true },

  },
  {
    path:      '/checkout',
    name:      'checkout',
    component: CheckoutView,
    meta:      { requiresAuth: true },
  },

  // ── Catch all 404 ──────────────────────────────────────────
  {
    path:      '/:pathMatch(.*)*',
    name:      'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

// ── Création du routeur ───────────────────────────────────────
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Revenir en haut de page à chaque navigation
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

// ── Flag : session restaurée une seule fois ────────────────────
let sessionRestored = false

// ── Guard de navigation global ────────────────────────────────
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // 1. Restaurer la session une seule fois au premier chargement
  //    Appelle GET /api/auth/me si un token est en localStorage
  if (!sessionRestored) {
    sessionRestored = true
    await authStore.restoreSession()
  }

  const isAuthenticated = authStore.isAuthenticated
  const isAdmin         = authStore.isAdmin

  // 2. Route qui nécessite d'être connecté
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Mémoriser la page demandée pour rediriger après connexion
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  // 3. Route réservée aux non-connectés (login, register)
  if (to.meta.requiresGuest && isAuthenticated) {
    return next({ name: 'account' })
  }

  // 4. Route réservée aux admins
  if (to.meta.requiresAdmin && !isAdmin) {
    return next({ name: 'home' })
  }

  // 5. Tout est OK, continuer
  next()
})

export default router