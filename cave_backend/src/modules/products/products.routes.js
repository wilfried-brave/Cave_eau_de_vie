// ═══════════════════════════════════════════════════════════
//  products/products.routes.js — Routes produits
//  Base : /api/products
// ═══════════════════════════════════════════════════════════
const express = require('express')
const router  = express.Router()
const ctrl    = require('./products.controller')
const { protect, adminOnly } = require('../../middlewares/auth.middleware')

// ─── Publiques ────────────────────────────────────────────────
router.get('/',             ctrl.getAll)         // GET /api/products?type=rouge&page=1
router.get('/categories',   ctrl.getCategories)  // GET /api/products/categories
router.get('/featured',     ctrl.getFeatured)    // GET /api/products/featured
router.get('/new',          ctrl.getNew)         // GET /api/products/new
router.get('/promo',        ctrl.getPromo)       // GET /api/products/promo
router.get('/:id',          ctrl.getById)        // GET /api/products/42
router.get('/:id/related',  ctrl.getRelated)     // GET /api/products/42/related

// ─── Admin seulement ──────────────────────────────────────────
router.post('/',   protect, adminOnly, ctrl.create)  // POST   /api/products
router.put('/:id', protect, adminOnly, ctrl.update)  // PUT    /api/products/42
router.delete('/:id', protect, adminOnly, ctrl.remove) // DELETE /api/products/42

module.exports = router