// ═══════════════════════════════════════════════════════════
//  utils/generateToken.js — Génération des tokens JWT
//
//  JWT (JSON Web Token) = système d'authentification sans
//  session côté serveur. Le client reçoit deux tokens :
//
//  1. ACCESS TOKEN  (durée courte : 15 min)
//     → Envoyé à chaque requête protégée dans le header :
//       Authorization: Bearer <token>
//
//  2. REFRESH TOKEN (durée longue : 7 jours)
//     → Stocké en base de données
//     → Permet de renouveler l'access token sans reconnexion
// ═══════════════════════════════════════════════════════════
const jwt  = require('jsonwebtoken')
const { v4: uuidv4 } = require('uuid')
const prisma = require('../config/db')

// ─── Générer l'access token (durée courte) ────────────────────
const generateAccessToken = (userId, role) => {
  return jwt.sign(
    {
      userId, // ID de l'utilisateur
      role,   // "CLIENT" ou "ADMIN"
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
  )
}

// ─── Générer et sauvegarder le refresh token en BDD ──────────
const generateRefreshToken = async (userId) => {
  // Créer un token unique (UUID)
  const token = uuidv4()

  // Calculer la date d'expiration (7 jours par défaut)
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + 7)

  // Supprimer les anciens refresh tokens de cet utilisateur
  // (garder la BDD propre)
  await prisma.refreshToken.deleteMany({ where: { userId } })

  // Sauvegarder le nouveau token en base
  await prisma.refreshToken.create({
    data: { token, userId, expiresAt }
  })

  return token
}

// ─── Vérifier un access token ────────────────────────────────
const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET)
  } catch (err) {
    // TokenExpiredError → le client doit utiliser le refresh token
    // JsonWebTokenError → token invalide/falsifié
    throw err
  }
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
}