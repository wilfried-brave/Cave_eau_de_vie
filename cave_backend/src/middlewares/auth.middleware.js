// ═══════════════════════════════════════════════════════════
//  middlewares/auth.middleware.js — Protection des routes
//
//  Un middleware est une fonction qui s'exécute ENTRE la
//  réception de la requête et l'exécution du contrôleur.
//  Il peut bloquer la requête ou la laisser passer.
//
//  Usage dans les routes :
//    router.get('/profile', protect, getProfile)
//    router.delete('/user/:id', protect, adminOnly, deleteUser)
// ═══════════════════════════════════════════════════════════
const { verifyAccessToken } = require('../utils/generateToken')
const { errorResponse }     = require('../utils/apiResponse')
const prisma                = require('../config/db')

// ─── Middleware : Vérifier que l'utilisateur est connecté ─────
const protect = async (req, res, next) => {
  try {
    // 1. Récupérer le token dans le header Authorization
    //    Format attendu : "Bearer eyJhbGciOiJIUzI1..."
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 'Token d\'authentification manquant', 401)
    }

    // 2. Extraire le token (supprimer "Bearer ")
    const token = authHeader.split(' ')[1]

    // 3. Vérifier la validité du token JWT
    //    → Lance une erreur si expiré ou invalide
    const decoded = verifyAccessToken(token)

    // 4. Vérifier que l'utilisateur existe toujours en BDD
    //    (il pourrait avoir été supprimé depuis)
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, name: true, email: true, role: true, isActive: true }
    })

    if (!user) {
      return errorResponse(res, 'Utilisateur introuvable', 401)
    }

    // 5. Vérifier que le compte est actif
    if (!user.isActive) {
      return errorResponse(res, 'Compte désactivé. Contactez le support.', 403)
    }

    // 6. Attacher l'utilisateur à la requête pour les contrôleurs suivants
    //    → Accessible via req.user dans tous les contrôleurs protégés
    req.user = user

    next() // Passer au contrôleur
  } catch (err) {
    // Token expiré → le client doit utiliser le refresh token
    if (err.name === 'TokenExpiredError') {
      return errorResponse(res, 'Session expirée. Veuillez vous reconnecter.', 401)
    }
    // Token invalide (falsifié, malformé…)
    return errorResponse(res, 'Token invalide', 401)
  }
}

// ─── Middleware : Vérifier que l'utilisateur est ADMIN ────────
const adminOnly = (req, res, next) => {
  // protect() doit être appelé avant pour avoir req.user
  if (!req.user || req.user.role !== 'ADMIN') {
    return errorResponse(res, 'Accès réservé aux administrateurs', 403)
  }
  next()
}

// ─── Middleware : Vérifier que c'est le bon utilisateur ───────
// Permet à un utilisateur d'accéder seulement à SES propres données
// OU à un admin d'accéder à n'importe quelles données
const ownerOrAdmin = (paramName = 'userId') => {
  return (req, res, next) => {
    const targetId = parseInt(req.params[paramName])
    const isOwner  = req.user.id === targetId
    const isAdmin  = req.user.role === 'ADMIN'

    if (!isOwner && !isAdmin) {
      return errorResponse(res, 'Accès non autorisé', 403)
    }
    next()
  }
}

module.exports = { protect, adminOnly, ownerOrAdmin }