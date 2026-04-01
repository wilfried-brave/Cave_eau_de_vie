// reviews/reviews.routes.js — Base : /api/products/:productId/reviews
const express = require('express')
// mergeParams permet d'accéder à :productId du routeur parent
const router  = express.Router({ mergeParams: true })
const ctrl    = require('./reviews.controller')
const { protect, adminOnly } = require('../../middlewares/auth.middleware')

// GET    /api/products/:productId/reviews        → Avis publics
router.get('/', ctrl.getByProduct)

// POST   /api/products/:productId/reviews        → Soumettre un avis
router.post('/', protect, ctrl.create)

// ── Admin ─────────────────────────────────────────────────────
// GET    /api/reviews/pending                    → Avis en attente
// (monté séparément dans app.js)
router.get('/pending',       adminOnly, ctrl.getPending)
router.patch('/:id/approve', protect, adminOnly, ctrl.approve)
router.delete('/:id',        protect, adminOnly, ctrl.remove)

module.exports = router