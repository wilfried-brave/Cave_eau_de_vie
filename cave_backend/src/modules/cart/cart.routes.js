// cart/cart.routes.js — Base : /api/cart (toutes protégées)
const express = require('express')
const router  = express.Router()
const ctrl    = require('./cart.controller')
const { protect } = require('../../middlewares/auth.middleware')

router.use(protect) // Toutes les routes panier nécessitent d'être connecté

router.get('/',                       ctrl.getCart)    // GET    /api/cart
router.post('/add',                   ctrl.addItem)    // POST   /api/cart/add
router.put('/update',                 ctrl.updateItem) // PUT    /api/cart/update
router.delete('/remove/:productId',   ctrl.removeItem) // DELETE /api/cart/remove/42
router.delete('/clear',               ctrl.clearCart)  // DELETE /api/cart/clear

module.exports = router