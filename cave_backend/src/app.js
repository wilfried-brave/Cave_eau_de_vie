// app.js — NE PAS mettre require('dotenv').config() ici
// dotenv est déjà chargé dans server.js AVANT ce fichier

const express     = require('express')
const cors        = require('cors')
const helmet      = require('helmet')
const morgan      = require('morgan')
const rateLimit   = require('express-rate-limit')

const { errorHandler, notFound } = require('./middlewares/error.middleware')

const authRoutes       = require('./modules/auth/auth.routes')
const productRoutes    = require('./modules/products/products.routes')
const cartRoutes       = require('./modules/cart/cart.routes')
const orderRoutes      = require('./modules/orders/orders.routes')
const userRoutes       = require('./modules/users/users.routes')
const reviewRoutes     = require('./modules/reviews/reviews.routes')
const newsletterRoutes = require('./modules/newsletter/newsletter.routes')

const app = express()

// ── Sécurité
app.use(helmet())

// ── CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// ── Logs HTTP
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
} else {
  app.use(morgan('combined'))
}

// ── Body parsers
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ── Rate limiting global
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Trop de requêtes. Réessayez dans 15 min.' }
})
app.use('/api', globalLimiter)

// ── Rate limiting strict sur l'auth (anti brute-force)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Trop de tentatives. Réessayez dans 15 min.' }
})
app.use('/api/auth/login',           authLimiter)
app.use('/api/auth/forgot-password', authLimiter)

// ── Route de santé
app.get('/api/health', (req, res) => {
  res.json({
    success:     true,
    message:     'Cave Eau de Vie API — Opérationnelle 🍷',
    version:     '1.0.0',
    environment: process.env.NODE_ENV,
    timestamp:   new Date().toISOString(),
  })
})

// ── Routes
app.use('/api/auth',       authRoutes)
app.use('/api/products',   productRoutes)
app.use('/api/cart',       cartRoutes)
app.use('/api/orders',     orderRoutes)
app.use('/api/users',      userRoutes)
app.use('/api/newsletter', newsletterRoutes)
app.use('/api/products/:productId/reviews', reviewRoutes)
app.use('/api/reviews', reviewRoutes)

// ── Erreurs (DOIT être après toutes les routes)
app.use(notFound)
app.use(errorHandler)

module.exports = app