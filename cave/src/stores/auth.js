// ============================================================
// src/stores/auth.js
// Store Pinia pour la gestion de l'authentification.
//
// Ce store est le point central pour :
//   - L'état de connexion (user, token, isAuthenticated)
//   - Les actions login / register / logout
//   - La persistance du token en localStorage
//   - La restauration de session au démarrage de l'app
//
// Utilisation dans un composant Vue :
//   import { useAuthStore } from '@/stores/auth'
//   const authStore = useAuthStore()
//   await authStore.login({ email, password })
//   authStore.isAuthenticated  → true/false
//   authStore.user             → { id, name, email, role }
// ============================================================

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as authService from '@/services/auth.service'

export const useAuthStore = defineStore('auth', () => {

  // ── État ────────────────────────────────────────────────────
  const user        = ref(null)   // Utilisateur connecté (null si déconnecté)
  const accessToken = ref(null)   // Token JWT d'accès
  const isLoading   = ref(false)  // Chargement en cours

  // ── Getters (propriétés calculées) ──────────────────────────

  /** L'utilisateur est-il connecté ? */
  const isAuthenticated = computed(() => !!user.value && !!accessToken.value)

  /** Est-ce un administrateur ? */
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  /** Prénom seul (le backend stocke un champ "name" complet) */
  const firstName = computed(() => {
    if (!user.value?.name) return ''
    return user.value.name.split(' ')[0]
  })

  /** Nom affiché (ex: "Jean D.") */
  const displayName = computed(() => {
    if (!user.value?.name) return ''
    const parts = user.value.name.trim().split(' ')
    if (parts.length === 1) return parts[0]
    return `${parts[0]} ${parts[parts.length - 1].charAt(0)}.`
  })

  // ── Actions ─────────────────────────────────────────────────

  /**
   * Persister le token en localStorage et dans l'instance Axios
   * (l'intercepteur dans api.js lira localStorage automatiquement)
   */
  const _setToken = (token) => {
    accessToken.value = token
    if (token) {
      localStorage.setItem('accessToken', token)
    } else {
      localStorage.removeItem('accessToken')
    }
  }

  /**
   * INSCRIPTION — Créer un compte et connecter automatiquement
   * @param {{ firstName, lastName, email, password, phone? }} formData
   */
  const register = async (formData) => {
    isLoading.value = true
    try {
      const { user: newUser, accessToken: token } = await authService.register(formData)
      user.value = newUser
      _setToken(token)
      return { success: true }
    } finally {
      isLoading.value = false
    }
  }

  /**
   * CONNEXION
   * @param {{ email, password }} credentials
   */
  const login = async (credentials) => {
    isLoading.value = true
    try {
      const { user: loggedUser, accessToken: token } = await authService.login(credentials)
      user.value = loggedUser
      _setToken(token)
      return { success: true }
    } finally {
      isLoading.value = false
    }
  }

  /**
   * DÉCONNEXION — Nettoie l'état local et révoque le token côté serveur
   */
  const logout = async () => {
    try {
      // Tenter de révoquer le refresh token côté serveur
      await authService.logout()
    } catch {
      // Même si le serveur échoue, on déconnecte côté client
    } finally {
      user.value    = null
      _setToken(null)
    }
  }

  /**
   * RESTAURER LA SESSION — À appeler au démarrage de l'app (App.vue ou router)
   * Vérifie si un token est en localStorage et récupère le profil
   */
  const restoreSession = async () => {
    const savedToken = localStorage.getItem('accessToken')
    if (!savedToken) return // Pas de token → pas de session

    accessToken.value = savedToken // Pré-remplir pour que l'intercepteur fonctionne

    try {
      isLoading.value = true
      const { user: me } = await authService.getMe()
      user.value = me
    } catch {
      // Token invalide ou expiré → nettoyer
      user.value = null
      _setToken(null)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * MOT DE PASSE OUBLIÉ
   * @param {string} email
   */
  const forgotPassword = async (email) => {
    return authService.forgotPassword(email)
  }

  /**
   * RÉINITIALISER LE MOT DE PASSE
   * @param {{ token, password }} data
   */
  const resetPassword = async (data) => {
    return authService.resetPassword(data)
  }

  /**
   * CHANGER LE MOT DE PASSE (connecté)
   * @param {{ oldPassword, newPassword }} data
   */
  const changePassword = async (data) => {
    return authService.changePassword(data)
  }

  /**
   * METTRE À JOUR LE PROFIL
   * @param {{ name?, phone?, city? }} data
   */
  const updateProfile = async (data) => {
    const updatedUser = await authService.updateProfile(data)
    // Mettre à jour l'état local avec les nouvelles données
    user.value = { ...user.value, ...updatedUser }
    return updatedUser
  }

  // ── Exposer l'API publique du store ──────────────────────────
  return {
    // État
    user,
    accessToken,
    isLoading,
    // Getters
    isAuthenticated,
    isAdmin,
    firstName,
    displayName,
    // Actions
    register,
    login,
    logout,
    restoreSession,
    forgotPassword,
    resetPassword,
    changePassword,
    updateProfile,
  }
})