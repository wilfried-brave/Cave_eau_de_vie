// ═══════════════════════════════════════════════════════════
//  newsletter/newsletter.service.js
// ═══════════════════════════════════════════════════════════
const prisma = require('../../config/db')

// ─── S'abonner ────────────────────────────────────────────────
const subscribe = async (email) => {
  // upsert → réactiver si déjà inscrit mais désabonné
  const subscriber = await prisma.newsletter.upsert({
    where:  { email: email.toLowerCase() },
    create: { email: email.toLowerCase() },
    update: { isActive: true }
  })
  return { message: 'Merci pour votre abonnement !' }
}

// ─── Se désabonner ────────────────────────────────────────────
const unsubscribe = async (email) => {
  await prisma.newsletter.updateMany({
    where: { email: email.toLowerCase() },
    data:  { isActive: false }
  })
  return { message: 'Vous avez été désabonné(e) avec succès.' }
}

// ─── Liste des abonnés actifs (Admin) ────────────────────────
const getAll = async (query = {}) => {
  const page  = parseInt(query.page) || 1
  const limit = parseInt(query.limit) || 50
  const skip  = (page - 1) * limit

  const [subscribers, total] = await Promise.all([
    prisma.newsletter.findMany({
      where:   { isActive: true },
      orderBy: { subscribedAt: 'desc' },
      skip, take: limit
    }),
    prisma.newsletter.count({ where: { isActive: true } })
  ])

  return { subscribers, total, page, totalPages: Math.ceil(total / limit) }
}

module.exports = { subscribe, unsubscribe, getAll }