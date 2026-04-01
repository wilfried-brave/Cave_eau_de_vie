// ═══════════════════════════════════════════════════════════
//  auth/auth.routes.js — Définition des routes d'authentification
//
//  Toutes les routes commencent par /api/auth/
//  Exemple : POST http://localhost:3000/api/auth/login
// ═══════════════════════════════════════════════════════════
const express = require('express')
const router  = express.Router()

const ctrl = require('./auth.controller')
const { protect } = require('../../middlewares/auth.middleware')
const {
  validate,
  registerRules,
  loginRules,
  updateProfileRules,
  forgotPasswordRules,
  resetPasswordRules,
  changePasswordRules,
} = require('./auth.validation')

// ─── Routes publiques (pas de token nécessaire) ───────────────
// POST /api/auth/register     → Créer un compte
router.post('/register', registerRules, validate, ctrl.register)

// POST /api/auth/login        → Se connecter
router.post('/login', loginRules, validate, ctrl.login)

// POST /api/auth/refresh      → Renouveler le token d'accès
router.post('/refresh', ctrl.refresh)

// POST /api/auth/logout       → Se déconnecter
router.post('/logout', ctrl.logout)

// POST /api/auth/forgot-password → Demander réinitialisation
router.post('/forgot-password', forgotPasswordRules, validate, ctrl.forgotPassword)

// POST /api/auth/reset-password  → Réinitialiser avec le token
router.post('/reset-password', resetPasswordRules, validate, ctrl.resetPassword)

// ─── Routes protégées (token JWT requis) ─────────────────────
// GET  /api/auth/me                → Profil utilisateur courant
router.get('/me', protect, ctrl.getMe)
// GET /api/auth/all               → Tous les utilisateurs (admin only) 
router.get('/all', protect, ctrl.getAllUsers)
// PUT  /api/auth/change-password   → Changer mot de passe
router.put('/change-password', protect, changePasswordRules, validate, ctrl.changePassword)
// PATCH /api/auth/update-profile -> Modifier ses infos (nom, ville, etc.)
router.patch('/update-profile', protect, updateProfileRules, validate, ctrl.updateProfile)
module.exports = router