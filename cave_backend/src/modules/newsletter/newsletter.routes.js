// newsletter/newsletter.routes.js — Base : /api/newsletter
const express = require('express')
const router  = express.Router()
const ctrl    = require('./newsletter.controller')
const { protect, adminOnly } = require('../../middlewares/auth.middleware')

router.post('/subscribe',   ctrl.subscribe)          // POST /api/newsletter/subscribe
router.post('/unsubscribe', ctrl.unsubscribe)         // POST /api/newsletter/unsubscribe
router.get('/',  protect, adminOnly, ctrl.getAll)     // GET  /api/newsletter (admin)

module.exports = router