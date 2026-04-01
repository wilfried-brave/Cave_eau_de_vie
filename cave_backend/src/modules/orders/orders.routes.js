// ═══════════════════════════════════════════════════════════
//  orders/orders.routes.js — Base : /api/orders
//  Toutes les routes nécessitent d'être connecté
// ═══════════════════════════════════════════════════════════
const express = require('express')
const router  = express.Router()
const ctrl    = require('./orders.controller')
const { protect, adminOnly } = require('../../middlewares/auth.middleware')

router.use(protect) // Toutes les routes protégées

// ─── Routes Client ────────────────────────────────────────────
// POST   /api/orders              → Passer une commande
router.post('/', ctrl.create)

// GET    /api/orders              → Mon historique de commandes
router.get('/', ctrl.getUserOrders)

// GET    /api/orders/:id          → Détail d'une commande
router.get('/:id', ctrl.getById)

// POST   /api/orders/:id/cancel   → Annuler une commande
router.post('/:id/cancel', ctrl.cancel)

// GET    /api/orders/:id/tracking → Suivi de livraison (timeline)
router.get('/:id/tracking', ctrl.getTracking)

// ─── Routes Admin ─────────────────────────────────────────────
// GET    /api/orders/admin/all           → Toutes les commandes
router.get('/admin/all', adminOnly, ctrl.getAllAdmin)

// PUT    /api/orders/admin/:id/status    → Changer le statut
router.put('/admin/:id/status', adminOnly, ctrl.updateStatus)

module.exports = router