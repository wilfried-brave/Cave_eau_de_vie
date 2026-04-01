// ═══════════════════════════════════════════════════════════
//  middlewares/error.middleware.js — Gestionnaire d'erreurs global
//
//  Ce middleware DOIT être le DERNIER enregistré dans app.js.
//  Il intercepte toutes les erreurs non gérées dans les routes
//  et retourne une réponse JSON propre.
//
//  Usage dans les contrôleurs :
//    try { ... } catch (err) { next(err) }
// ═══════════════════════════════════════════════════════════

const errorHandler = (err, req, res, next) => {
  // Log l'erreur en console (avec stack trace en développement)
  console.error(`[ERROR] ${req.method} ${req.url}`)
  console.error(err.message)
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack)
  }

  // ── Erreurs Prisma ────────────────────────────────────────
  // P2002 → Violation de contrainte unique (ex: email déjà pris)
  if (err.code === 'P2002') {
    const field = err.meta?.target?.[0] || 'champ'
    return res.status(409).json({
      success: false,
      message: `Ce ${field} est déjà utilisé.`,
    })
  }

  // P2025 → Enregistrement introuvable (ex: UPDATE d'un ID inexistant)
  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Ressource introuvable.',
    })
  }

  // ── Erreurs de validation Express-validator ───────────────
  if (err.type === 'validation') {
    return res.status(422).json({
      success: false,
      message: 'Données invalides',
      errors:  err.errors,
    })
  }

  // ── Erreur JWT ────────────────────────────────────────────
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ success: false, message: 'Token invalide' })
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ success: false, message: 'Session expirée' })
  }

  // ── Erreur par défaut (500) ───────────────────────────────
  const statusCode = err.statusCode || 500
  const message    = err.message || 'Erreur interne du serveur'

  res.status(statusCode).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'Une erreur est survenue. Veuillez réessayer.'
      : message,
  })
}

// ─── Middleware 404 — route introuvable ────────────────────────
const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route introuvable : ${req.method} ${req.url}`,
  })
}

module.exports = { errorHandler, notFound }