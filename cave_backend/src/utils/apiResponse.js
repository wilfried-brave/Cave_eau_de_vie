// ═══════════════════════════════════════════════════════════
//  utils/apiResponse.js — Réponses API standardisées
//
//  Toutes les réponses de l'API ont le même format JSON :
//  {
//    "success": true | false,
//    "message": "Description",
//    "data":    { ... }   // présent si succès
//    "error":   "..."     // présent si erreur
//  }
//  Cela facilite le traitement côté frontend (Axios).
// ═══════════════════════════════════════════════════════════

// ─── Réponse succès ───────────────────────────────────────────
const successResponse = (res, message, data = null, statusCode = 200) => {
  const response = { success: true, message }
  if (data !== null) response.data = data
  return res.status(statusCode).json(response)
}

// ─── Réponse erreur ───────────────────────────────────────────
const errorResponse = (res, message, statusCode = 400, errors = null) => {
  const response = { success: false, message }
  if (errors) response.errors = errors
  return res.status(statusCode).json(response)
}

// ─── Codes HTTP fréquents ─────────────────────────────────────
// 200 OK            → requête réussie ;
// 201 Created       → ressource créée avec succès ;
// 400 Bad Request   → données invalides côté client ;
// 401 Unauthorized  → non authentifié ;
// 403 Forbidden     → authentifié mais pas autorisé ;
// 404 Not Found     → ressource introuvable ;
// 409 Conflict      → conflit (ex: email déjà utilisé) ;
// 422 Unprocessable → validation échouée ;
// 500 Server Error  → erreur serveur inattendue ;

module.exports = { successResponse, errorResponse }