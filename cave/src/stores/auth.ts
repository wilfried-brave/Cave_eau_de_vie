// ═══════════════════════════════════════════════════════════
//  Store AUTH — Pinia (Composition API)
//  🟡 Mock actif · 🔌 Appels API commentés prêts à brancher
// ═══════════════════════════════════════════════════════════
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
// 🔌 Décommenter quand le backend est prêt :
// import { authService } from '@/services/api'

// ── Données MOCK utilisateur ─────────────────────────────────
// Simule un utilisateur connecté pour développer le frontend
const MOCK_USER = {
  id:     1,
  name:   'Clément Nkomo',
  email:  'clement@example.cm',
  phone:  '+237 6XX XXX XXX',
  role:   'client',
  avatar: null,
}

export const useAuthStore = defineStore('auth', () => {

  // ── State ─────────────────────────────────────────────────
  const user  = ref(JSON.parse(localStorage.getItem('edv_user') || 'null'))
  const token = ref(localStorage.getItem('edv_token') || null)
  const isLoading = ref(false)
  const error     = ref(null)

  // ── Getters ───────────────────────────────────────────────
  const isAuthenticated = computed(() => !!token.value)
  const userName        = computed(() => user.value?.name || '')
  const userInitials    = computed(() => {
    if (!user.value?.name) return '?'
    return user.value.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  })

  // ── Actions ───────────────────────────────────────────────

  /**
   * CONNEXION
   * 🟡 Mock : accepte n'importe quel email/mdp → simule succès
   * 🔌 Vrai appel : const { data } = await authService.login(credentials)
   */
  async function login(credentials) {
    isLoading.value = true
    error.value     = null
    try {
      // ─────────────────────────────────────────────────────
      // 🟡 MOCK — simulé localement
      // ─────────────────────────────────────────────────────
      await new Promise(r => setTimeout(r, 600))
      const mockToken = 'mock-jwt-token-' + Date.now()
      const data = { token: mockToken, refreshToken: 'mock-refresh', user: MOCK_USER }

      // ─────────────────────────────────────────────────────
      // 🔌 VRAI APPEL — décommenter quand backend prêt
      // const { data } = await authService.login(credentials)
      // ─────────────────────────────────────────────────────

      token.value = data.token
      user.value  = data.user
      localStorage.setItem('edv_token',         data.token)
      localStorage.setItem('edv_refresh_token', data.refreshToken)
      localStorage.setItem('edv_user',          JSON.stringify(data.user))
      return data

    } catch (err) {
      error.value = err.message || 'Identifiants incorrects'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * INSCRIPTION
   * 🟡 Mock : simule création de compte
   * 🔌 Vrai appel : const { data } = await authService.register(userData)
   */
  async function register(userData) {
    isLoading.value = true
    error.value     = null
    try {
      // 🟡 MOCK
      await new Promise(r => setTimeout(r, 800))
      return { success: true, message: 'Compte créé avec succès !' }

      // 🔌 VRAI APPEL
      // const { data } = await authService.register(userData)
      // return data

    } catch (err) {
      error.value = err.message || 'Erreur lors de l\'inscription'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * DÉCONNEXION
   * 🔌 Vrai appel : await authService.logout(refreshToken)
   */
  async function logout() {
    try {
      // 🔌 VRAI APPEL — décommenter quand backend prêt
      // const refreshToken = localStorage.getItem('edv_refresh_token')
      // if (refreshToken) await authService.logout(refreshToken)
    } finally {
      token.value = null
      user.value  = null
      localStorage.removeItem('edv_token')
      localStorage.removeItem('edv_refresh_token')
      localStorage.removeItem('edv_user')
    }
  }

  /**
   * RÉCUPÉRER LE PROFIL COURANT
   * 🔌 Vrai appel : const { data } = await authService.getMe()
   */
  async function fetchMe() {
    try {
      // 🟡 MOCK — retourne le mock user
      user.value = MOCK_USER
      localStorage.setItem('edv_user', JSON.stringify(MOCK_USER))

      // 🔌 VRAI APPEL
      // const { data } = await authService.getMe()
      // user.value = data
      // localStorage.setItem('edv_user', JSON.stringify(data))
    } catch (err) {
      console.error('Impossible de récupérer le profil :', err)
    }
  }

  return {
    user, token, isLoading, error,
    isAuthenticated, userName, userInitials,
    login, register, logout, fetchMe,
  }
})