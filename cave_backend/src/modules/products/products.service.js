// ═══════════════════════════════════════════════════════════
//  products/products.service.js — Logique métier produits
// ═══════════════════════════════════════════════════════════
const prisma = require('../../config/db')

// ─── Construire l'objet "where" à partir des query params ────
const buildFilters = (query) => {
  const where = { isActive: true }

  // Filtre par type (rouge, blanc, whisky…)
  if (query.type) where.type = query.type

  // Filtre par catégorie (slug)
  if (query.categorie) {
    where.category = { slug: query.categorie }
  }

  // Filtre par pays
  if (query.pays) where.country = { contains: query.pays, mode: 'insensitive' }

  // Filtre par millésime
  if (query.millesime) where.vintage = query.millesime

  // Filtre par fourchette de prix
  if (query.minPrice || query.maxPrice) {
    where.price = {}
    if (query.minPrice) where.price.gte = parseFloat(query.minPrice)
    if (query.maxPrice) where.price.lte = parseFloat(query.maxPrice)
  }

  // Recherche textuelle (nom ou description)
  if (query.q) {
    where.OR = [
      { name:        { contains: query.q, mode: 'insensitive' } },
      { description: { contains: query.q, mode: 'insensitive' } },
      { region:      { contains: query.q, mode: 'insensitive' } },
    ]
  }

  // Produits en promo uniquement
  if (query.sort === 'promo') where.oldPrice = { not: null }

  // Nouveautés uniquement
  if (query.sort === 'nouveau') where.badge = 'Nouveau'

  return where
}

// ─── Construire l'objet "orderBy" ────────────────────────────
const buildSort = (sort) => {
  switch (sort) {
    case 'prix_asc':  return { price: 'asc' }
    case 'prix_desc': return { price: 'desc' }
    case 'notes':     return [{ reviews: { _count: 'desc' } }]
    case 'nouveau':   return { createdAt: 'desc' }
    default:          return [{ isFeatured: 'desc' }, { createdAt: 'desc' }]
  }
}

// ─── Liste paginée des produits ───────────────────────────────
const getAll = async (query) => {
  const page  = parseInt(query.page)  || 1
  const limit = parseInt(query.limit) || 12
  const skip  = (page - 1) * limit
  const where = buildFilters(query)
  const orderBy = buildSort(query.sort)

  // Exécuter la requête et le count en parallèle (plus rapide)
  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        images:   { where: { isMain: true }, take: 1 },
        category: { select: { name: true, slug: true } },
        _count:   { select: { reviews: true, favorites: true } },
      }
    }),
    prisma.product.count({ where })
  ])

  return {
    products,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNext: page < Math.ceil(total / limit),
      hasPrev: page > 1,
    }
  }
}

// ─── Produits mis en avant (homepage) ────────────────────────
const getFeatured = () => prisma.product.findMany({
  where:   { isActive: true, isFeatured: true },
  take:    8,
  include: { images: { where: { isMain: true }, take: 1 } },
  orderBy: { createdAt: 'desc' }
})

// ─── Nouveautés ───────────────────────────────────────────────
const getNew = () => prisma.product.findMany({
  where:   { isActive: true, badge: 'Nouveau' },
  take:    8,
  include: { images: { where: { isMain: true }, take: 1 } },
  orderBy: { createdAt: 'desc' }
})

// ─── Promotions ───────────────────────────────────────────────
const getPromo = () => prisma.product.findMany({
  where:   { isActive: true, oldPrice: { not: null } },
  take:    8,
  include: { images: { where: { isMain: true }, take: 1 } },
  orderBy: { createdAt: 'desc' }
})

// ─── Détail d'un produit ─────────────────────────────────────
const getById = async (id) => {
  const product = await prisma.product.findUnique({
    where:   { id: parseInt(id) },
    include: {
      images:       true,
      category:     { select: { name: true, slug: true } },
      tastingNotes: true,
      foodPairings: true,
      reviews: {
        where:   { isVisible: true },
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
        take:    10,
      },
      _count: { select: { reviews: true, favorites: true } }
    }
  })

  if (!product) {
    const err = new Error('Produit introuvable')
    err.statusCode = 404
    throw err
  }

  return product
}

// ─── Produits similaires ─────────────────────────────────────
const getRelated = async (id) => {
  const product = await prisma.product.findUnique({
    where:  { id: parseInt(id) },
    select: { type: true, categoryId: true }
  })
  if (!product) return []

  return prisma.product.findMany({
    where:   { isActive: true, type: product.type, id: { not: parseInt(id) } },
    take:    4,
    include: { images: { where: { isMain: true }, take: 1 } }
  })
}

// ─── Catégories ───────────────────────────────────────────────
const getCategories = () => prisma.category.findMany({
  where:   { isActive: true },
  include: { _count: { select: { products: { where: { isActive: true } } } } },
  orderBy: { name: 'asc' }
})

// ─── CRUD Admin : Créer un produit ───────────────────────────
const create = async (data) => {
  return prisma.product.create({
    data: {
      name:        data.name,
      slug:        data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      description: data.description,
      price:       parseFloat(data.price),
      oldPrice:    data.oldPrice ? parseFloat(data.oldPrice) : null,
      stock:       parseInt(data.stock) || 0,
      isFeatured:  data.isFeatured || false,
      badge:       data.badge || null,
      region:      data.region,
      country:     data.country,
      type:        data.type,
      vintage:     data.vintage,
      volume:      data.volume,
      alcohol:     data.alcohol ? parseFloat(data.alcohol) : null,
      grapes:      data.grapes,
      aging:       data.aging,
      temperature: data.temperature,
      keepUntil:   data.keepUntil,
      categoryId:  parseInt(data.categoryId),
    }
  })
}

// ─── CRUD Admin : Modifier un produit ────────────────────────
const update = async (id, data) => {
  return prisma.product.update({
    where: { id: parseInt(id) },
    data:  {
      ...data,
      price:    data.price    ? parseFloat(data.price)    : undefined,
      oldPrice: data.oldPrice ? parseFloat(data.oldPrice) : undefined,
      stock:    data.stock    ? parseInt(data.stock)      : undefined,
    }
  })
}

// ─── CRUD Admin : Supprimer un produit (soft delete) ─────────
const remove = async (id) => {
  // Soft delete : on désactive plutôt que de supprimer
  // pour préserver l'historique des commandes
  return prisma.product.update({
    where: { id: parseInt(id) },
    data:  { isActive: false }
  })
}

module.exports = { getAll, getFeatured, getNew, getPromo, getById, getRelated, getCategories, create, update, remove }