// ============================================================
// src/services/auth.service.js
// Fonctions d'appel API pour l'authentification.
//
// Chaque fonction correspond à une route backend :
//   POST /api/auth/register
//   POST /api/auth/login
//   POST /api/auth/logout
//   GET  /api/auth/me
//   POST /api/auth/forgot-password
//   POST /api/auth/reset-password
//   PUT  /api/auth/change-password
//   PATCH /api/auth/update-profile
// ============================================================

import api from './api'

// ── Inscription ───────────────────────────────────────────────
/**
 * Créer un nouveau compte utilisateur
 * @param {{ name, email, password, phone? }} data
 * @returns {{ user, accessToken }}
 */
export const register = async (data) => {
  // Le backend attend : name (pas firstName/lastName séparés selon ton auth.validation)
  // On reconstitue le champ "name" depuis firstName + lastName du formulaire Vue
  const payload = {
    name:     `${data.firstName} ${data.lastName}`.trim(),
    email:    data.email,
    password: data.password,
    phone:    data.phone || undefined,
  }
  const response = await api.post('/auth/register', payload)
  return response.data.data // { user, accessToken }
}

// ── Connexion ─────────────────────────────────────────────────
/**
 * Connecter un utilisateur existant
 * @param {{ email, password }} credentials
 * @returns {{ user, accessToken }}
 */
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  return response.data.data // { user, accessToken }
}

// ── Déconnexion ───────────────────────────────────────────────
/**
 * Déconnecter l'utilisateur (révoque le refresh token côté serveur)
 */
export const logout = async () => {
  await api.post('/auth/logout')
}

// ── Profil courant ────────────────────────────────────────────
/**
 * Récupérer le profil de l'utilisateur connecté
 * @returns {{ user }}
 */
export const getMe = async () => {
  const response = await api.get('/auth/me')
  return response.data.data // { user }
}

// ── Mot de passe oublié ───────────────────────────────────────
/**
 * Demander un lien de réinitialisation de mot de passe
 * @param {string} email
 */
export const forgotPassword = async (email) => {
  const response = await api.post('/auth/forgot-password', { email })
  return response.data
}

// ── Réinitialiser le mot de passe ─────────────────────────────
/**
 * Réinitialiser le mot de passe avec le token reçu par e-mail
 * @param {{ token, password }} data
 */
export const resetPassword = async (data) => {
  const response = await api.post('/auth/reset-password', data)
  return response.data
}

// ── Changer le mot de passe (connecté) ────────────────────────
/**
 * Modifier le mot de passe depuis le compte connecté
 * @param {{ oldPassword, newPassword }} data
 */
export const changePassword = async (data) => {
  const response = await api.put('/auth/change-password', data)
  return response.data
}

// ── Mettre à jour le profil ───────────────────────────────────
/**
 * Modifier les infos du profil (nom, téléphone, ville…)
 * @param {{ name?, email?, phone?, city? }} data
 */
export const updateProfile = async (data) => {
  const response = await api.patch('/auth/update-profile', data)
  return response.data.data
}