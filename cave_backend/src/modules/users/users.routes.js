// ═══════════════════════════════════════════════════════════
//  users/users.routes.js — Base : /api/users
// ═══════════════════════════════════════════════════════════
const express = require('express')
const router  = express.Router()
const ctrl    = require('./users.controller')
const { protect, adminOnly } = require('../../middlewares/auth.middleware')

router.use(protect) // Tout nécessite d'être connecté

// ── Profil ────────────────────────────────────────────────────
router.get('/profile',    ctrl.getProfile)     // GET /api/users/profile
router.put('/profile',    ctrl.updateProfile)  // PUT /api/users/profile
router.delete('/profile', ctrl.deleteProfile)  // DELETE /api/users/profile
// ── Adresses ──────────────────────────────────────────────────
router.get('/addresses',        ctrl.getAddresses)   // GET    /api/users/addresses
router.post('/addresses',       ctrl.addAddress)     // POST   /api/users/addresses
router.put('/addresses/:id',    ctrl.updateAddress)  // PUT    /api/users/addresses/5
router.delete('/addresses/:id', ctrl.deleteAddress)  // DELETE /api/users/addresses/5

// ── Favoris ───────────────────────────────────────────────────
router.get('/favorites',              ctrl.getFavorites)   // GET    /api/users/favorites
router.post('/favorites/:productId',  ctrl.addFavorite)    // POST   /api/users/favorites/42
router.delete('/favorites/:productId',ctrl.removeFavorite) // DELETE /api/users/favorites/42

// ── Notifications ─────────────────────────────────────────────
router.get('/notifications',         ctrl.getNotifications)  // GET  /api/users/notifications
router.put('/notifications/:id/read',ctrl.markNotifRead)     // PUT  /api/users/notifications/3/read
router.put('/notifications/read-all',ctrl.markAllNotifsRead) // PUT  /api/users/notifications/read-all

// ── Admin ─────────────────────────────────────────────────────
router.get('/admin',               adminOnly, ctrl.getAllAdmin)   // GET    /api/users/admin
router.patch('/admin/:id/toggle',  adminOnly, ctrl.toggleActive) // PATCH  /api/users/admin/5/toggle
router.delete('/admin/:id',        adminOnly, ctrl.deleteUser)   // DELETE /api/users/admin/5

module.exports = router