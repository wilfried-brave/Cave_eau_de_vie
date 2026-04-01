// ═══════════════════════════════════════════════════════════
//  reviews/reviews.service.js — Avis clients
//
//  Fonctionnement :
//  1. Client soumet un avis (isVisible = false → modération)
//  2. Admin approuve → isVisible = true → visible publiquement
//  3. Un client ne peut laisser qu'UN seul avis par produit
// ═══════════════════════════════════════════════════════════
const prisma = require('../../config/db')

// ─── Avis d'un produit (publics et approuvés) ────────────────
const getByProduct = async (productId, query = {}) => {
  const page  = parseInt(query.page)  || 1
  const limit = parseInt(query.limit) || 10
  const skip  = (page - 1) * limit

  const where = { productId: parseInt(productId), isVisible: true }

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip, take: limit,
      include: { user: { select: { name: true } } }
    }),
    prisma.review.count({ where })
  ])

  // Calculer la note moyenne et la distribution par étoiles
  const allRatings = await prisma.review.findMany({
    where:  { productId: parseInt(productId), isVisible: true },
    select: { rating: true }
  })

  const avgRating = allRatings.length
    ? (allRatings.reduce((s, r) => s + r.rating, 0) / allRatings.length).toFixed(1)
    : 0

  // Distribution : { 5: 70%, 4: 20%, 3: 5%, 2: 3%, 1: 2% }
  const distribution = [5, 4, 3, 2, 1].map(star => ({
    stars: star,
    count: allRatings.filter(r => r.rating === star).length,
    pct:   allRatings.length
      ? Math.round(allRatings.filter(r => r.rating === star).length / allRatings.length * 100)
      : 0
  }))

  return {
    reviews,
    stats: { avgRating: parseFloat(avgRating), total: allRatings.length, distribution },
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) }
  }
}

// ─── Créer un avis ────────────────────────────────────────────
const create = async (userId, productId, { rating, comment }) => {
  // Vérifier que le produit existe
  const product = await prisma.product.findUnique({ where: { id: parseInt(productId) } })
  if (!product) {
    const err = new Error('Produit introuvable')
    err.statusCode = 404
    throw err
  }

  // Vérifier que le client a bien commandé ce produit
  // (optionnel mais recommandé pour authenticité)
  const hasBought = await prisma.orderItem.findFirst({
    where: {
      productId: parseInt(productId),
      order: { userId, status: 'LIVRE' }
    }
  })
  // On autorise quand même mais on le marque (pour un badge "Achat vérifié" futur)
  const isVerifiedPurchase = !!hasBought

  // upsert → mettre à jour si l'avis existe déjà
  const review = await prisma.review.upsert({
    where: { userId_productId: { userId, productId: parseInt(productId) } },
    create: {
      userId, productId: parseInt(productId),
      rating: parseInt(rating),
      comment: comment || null,
      isVisible: false // En attente de modération
    },
    update: {
      rating: parseInt(rating),
      comment: comment || null,
      isVisible: false // Remettre en modération si modifié
    },
    include: { user: { select: { name: true } } }
  })

  return { review, isVerifiedPurchase, message: 'Avis soumis. Il sera visible après modération.' }
}

// ─── Approuver un avis (Admin) ────────────────────────────────
const approve = async (reviewId) => {
  return prisma.review.update({
    where: { id: parseInt(reviewId) },
    data:  { isVisible: true }
  })
}

// ─── Rejeter / Supprimer un avis (Admin) ─────────────────────
const remove = async (reviewId) => {
  return prisma.review.delete({ where: { id: parseInt(reviewId) } })
}

// ─── Tous les avis en attente de modération (Admin) ───────────
const getPending = async () => {
  return prisma.review.findMany({
    where:   { isVisible: false },
    orderBy: { createdAt: 'desc' },
    include: {
      user:    { select: { name: true, email: true } },
      product: { select: { name: true } }
    }
  })
}

module.exports = { getByProduct, create, approve, remove, getPending }