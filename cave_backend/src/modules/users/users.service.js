// ═══════════════════════════════════════════════════════════
//  users/users.service.js — Logique métier utilisateurs
//
//  Couvre : profil, adresses, favoris, notifications, admin
// ═══════════════════════════════════════════════════════════
const prisma = require('../../config/db')
const bcrypt = require('bcryptjs')

// ─── Champs publics du profil (jamais le mot de passe) ────────
const USER_SELECT = {
  id: true, name: true, email: true, phone: true,
  city: true, birthday: true, role: true,
  isActive: true, createdAt: true,
  _count: { select: { orders: true, favorites: true } }
}

// ─── Mon profil ───────────────────────────────────────────────
const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where:  { id: userId },
    select: USER_SELECT
  })
  if (!user) {
    const err = new Error('Utilisateur introuvable')
    err.statusCode = 404
    throw err
  }
  return user
}

// ─── Mettre à jour le profil ──────────────────────────────────
const updateProfile = async (userId, data) => {
  // Champs autorisés à modifier (le rôle et mot de passe sont exclus ici)
  const { name, phone, city, birthday } = data

  return prisma.user.update({
    where:  { id: userId },
    data:   { name, phone, city, birthday: birthday ? new Date(birthday) : undefined },
    select: USER_SELECT
  })
}

// ─── Supprimer mon compte (soft delete) ───────────────────────
const deleteProfile = async (userId) => {
  // CORRECT : On utilise update pour changer isActive à false
  await prisma.user.update({
    where: { id: userId }, // Correction : userId et non user.id
    data: { 
      isActive: false, 
      email: `deleted_${Date.now()}_${userId}@cave.deleted` 
    }
  })
}

// ─── Mes adresses ─────────────────────────────────────────────
const getAddresses = async (userId) => {
  return prisma.address.findMany({
    where:   { userId },
    orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }]
  })
}

// ─── Ajouter une adresse ──────────────────────────────────────
const addAddress = async (userId, { label, street, city, phone, instructions, isDefault }) => {
  // Si on veut définir cette adresse par défaut,
  // d'abord retirer le défaut des autres
  if (isDefault) {
    await prisma.address.updateMany({
      where: { userId },
      data:  { isDefault: false }
    })
  }

  // Si c'est la première adresse, la mettre par défaut automatiquement
  const count = await prisma.address.count({ where: { userId } })

  return prisma.address.create({
    data: {
      userId, label, street, city, phone,
      instructions: instructions || null,
      isDefault: isDefault || count === 0
    }
  })
}

// ─── Mettre à jour une adresse ────────────────────────────────
const updateAddress = async (userId, addressId, data) => {
  // Vérifier que l'adresse appartient bien à cet utilisateur
  const address = await prisma.address.findFirst({
    where: { id: parseInt(addressId), userId }
  })
  if (!address) {
    const err = new Error('Adresse introuvable')
    err.statusCode = 404
    throw err
  }

  if (data.isDefault) {
    await prisma.address.updateMany({ where: { userId }, data: { isDefault: false } })
  }

  return prisma.address.update({
    where: { id: parseInt(addressId) },
    data:  { ...data }
  })
}

// ─── Supprimer une adresse ────────────────────────────────────
const deleteAddress = async (userId, addressId) => {
  const address = await prisma.address.findFirst({
    where: { id: parseInt(addressId), userId }
  })
  if (!address) {
    const err = new Error('Adresse introuvable')
    err.statusCode = 404
    throw err
  }

  await prisma.address.delete({ where: { id: parseInt(addressId) } })

  // Si c'était l'adresse par défaut, définir la prochaine comme défaut
  if (address.isDefault) {
    const next = await prisma.address.findFirst({
      where:   { userId },
      orderBy: { createdAt: 'desc' }
    })
    if (next) {
      await prisma.address.update({
        where: { id: next.id },
        data:  { isDefault: true }
      })
    }
  }
}

// ─── Mes favoris ──────────────────────────────────────────────
const getFavorites = async (userId) => {
  const favorites = await prisma.favorite.findMany({
    where:   { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      product: {
        include: { images: { where: { isMain: true }, take: 1 } }
      }
    }
  })
  return favorites.map(f => ({ ...f.product, savedAt: f.createdAt }))
}

// ─── Ajouter aux favoris ──────────────────────────────────────
const addFavorite = async (userId, productId) => {
  // Vérifier que le produit existe
  const product = await prisma.product.findUnique({ where: { id: parseInt(productId) } })
  if (!product) {
    const err = new Error('Produit introuvable')
    err.statusCode = 404
    throw err
  }

  // upsert = créer si n'existe pas, ignorer si existe déjà
  await prisma.favorite.upsert({
    where:  { userId_productId: { userId, productId: parseInt(productId) } },
    create: { userId, productId: parseInt(productId) },
    update: {}  // Ne rien changer si déjà existant
  })

  return { message: 'Ajouté aux favoris' }
}

// ─── Retirer des favoris ──────────────────────────────────────
const removeFavorite = async (userId, productId) => {
  await prisma.favorite.deleteMany({
    where: { userId, productId: parseInt(productId) }
  })
  return { message: 'Retiré des favoris' }
}

// ─── Mes notifications ────────────────────────────────────────
const getNotifications = async (userId) => {
  const notifications = await prisma.notification.findMany({
    where:   { userId },
    orderBy: { createdAt: 'desc' },
    take:    20
  })
  const unreadCount = await prisma.notification.count({
    where: { userId, isRead: false }
  })
  return { notifications, unreadCount }
}

// ─── Marquer notification comme lue ──────────────────────────
const markNotificationRead = async (userId, notifId) => {
  await prisma.notification.updateMany({
    where: { id: parseInt(notifId), userId },
    data:  { isRead: true }
  })
}

// ─── Marquer toutes les notifications comme lues ──────────────
const markAllNotificationsRead = async (userId) => {
  await prisma.notification.updateMany({
    where: { userId, isRead: false },
    data:  { isRead: true }
  })
}

// ════════════════════════════════════════════════════════════
//  ADMIN — gestion des utilisateurs
// ════════════════════════════════════════════════════════════

// ─── Tous les utilisateurs (Admin) ────────────────────────────
const getAllAdmin = async (query = {}) => {
  const page  = parseInt(query.page)  || 1
  const limit = parseInt(query.limit) || 20
  const skip  = (page - 1) * limit
  const where = {}

  if (query.role)   where.role     = query.role
  if (query.search) {
    where.OR = [
      { name:  { contains: query.search, mode: 'insensitive' } },
      { email: { contains: query.search, mode: 'insensitive' } },
    ]
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip, take: limit,
      select: { ...USER_SELECT, isActive: true }
    }),
    prisma.user.count({ where })
  ])

  return { users, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } }
}

// ─── Activer / Désactiver un compte (Admin) ───────────────────
const toggleActive = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: parseInt(userId) } })
  if (!user) {
    const err = new Error('Utilisateur introuvable')
    err.statusCode = 404
    throw err
  }

  return prisma.user.update({
    where:  { id: parseInt(userId) },
    data:   { isActive: !user.isActive },
    select: USER_SELECT
  })
}

// ─── Supprimer un compte (Admin — soft delete) ────────────────
const deleteUser = async (userId) => {
  // On désactive plutôt que de supprimer pour préserver les commandes
  await prisma.user.update({
    where: { id: parseInt(userId) },
    data:  { isActive: false, email: `deleted_${Date.now()}_${userId}@cave.deleted` }
  })
}

module.exports = {
  getProfile, updateProfile, deleteProfile, deleteUser,
  getAddresses, addAddress, updateAddress, deleteAddress,
  getFavorites, addFavorite, removeFavorite,
  getNotifications, markNotificationRead, markAllNotificationsRead,
  getAllAdmin, toggleActive, deleteUser,
}