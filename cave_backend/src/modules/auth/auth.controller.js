// ═══════════════════════════════════════════════════════════
//  auth/auth.controller.js — Contrôleurs HTTP
//
//  Le contrôleur reçoit req/res, appelle le service,
//  et retourne la réponse HTTP formatée.
//  Il ne contient PAS de logique métier (c'est le rôle du service).
// ═══════════════════════════════════════════════════════════
const authService = require('./auth.service')
const { successResponse, errorResponse } = require('../../utils/apiResponse')

// ─── POST /auth/register ──────────────────────────────────────
const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body
    const result = await authService.register({ name, email, password, phone })

    return successResponse(res, 'Compte créé avec succès !', result, 201)
  } catch (err) {
    next(err) // Transmet à errorHandler
  }
}

// ─── POST /auth/login ─────────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const result = await authService.login({ email, password })

    return successResponse(res, 'Connexion réussie', result)
  } catch (err) {
    next(err)
  }
}

// ─── POST /auth/refresh ───────────────────────────────────────
// Renouveler l'access token à partir du refresh token
const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body
    const result = await authService.refreshAccessToken(refreshToken)

    return successResponse(res, 'Token renouvelé', result)
  } catch (err) {
    next(err)
  }
}

// ─── POST /auth/logout ────────────────────────────────────────
const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body
    await authService.logout(refreshToken)

    return successResponse(res, 'Déconnexion réussie')
  } catch (err) {
    next(err)
  }
}
// ____________ GEET/auth/all ____________
// retourne les informations de tous les utilisateurs (admin only)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await authService.getAllUsers()
    return successResponse(res, 'Utilisateurs récupérés', { users })
  } catch (err) {
    next(err)
  }
}

// ─── PATCH /auth/update-profile ───────────────────────────────
const updateProfile = async (req, res, next) => {
  try {
    // req.user.id vient du middleware protect
    const result = await authService.updateProfile(req.user.id, req.body)

    return successResponse(res, 'Profil mis à jour avec succès', { user: result })
  } catch (err) {
    next(err)
  }
}


// ─── GET /auth/me ─────────────────────────────────────────────
// Retourne les infos de l'utilisateur connecté
// req.user est injecté par le middleware protect
const getMe = async (req, res, next) => {
  try {
    return successResponse(res, 'Profil récupéré', { user: req.user })
  } catch (err) {
    next(err)
  }
}

// ─── POST /auth/forgot-password ───────────────────────────────
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body
    const result = await authService.forgotPassword(email)

    // Toujours 200 pour ne pas révéler si l'email existe
    return successResponse(res, result.message)
  } catch (err) {
    next(err)
  }
}

// ─── POST /auth/reset-password ────────────────────────────────
const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body
    const result = await authService.resetPassword(token, password)

    return successResponse(res, result.message)
  } catch (err) {
    next(err)
  }
}

// ─── PUT /auth/change-password ────────────────────────────────
// Changer le mot de passe quand l'utilisateur est connecté
const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body
    const result = await authService.changePassword(req.user.id, oldPassword, newPassword)

    return successResponse(res, result.message)
  } catch (err) {
    next(err)
  }
}

module.exports = {
  register,
  login,
  refresh,
  logout,
  getMe,
  getAllUsers,
  updateProfile,
  forgotPassword,
  resetPassword,
  changePassword,
}