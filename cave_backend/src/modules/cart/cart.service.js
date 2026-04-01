// ═══════════════════════════════════════════════════════════
//  cart/cart.service.js — Logique métier panier
//
//  Le panier est stocké en base de données (table cart + cart_items).
//  Chaque utilisateur a UN panier unique.
// ═══════════════════════════════════════════════════════════
const prisma = require('../../config/db')

// ─── Champs à sélectionner pour chaque item du panier ────────
const cartItemSelect = {
  id:       true,
  quantity: true,
  price:    true,
  product: {
    select: {
      id:    true,
      name:  true,
      price: true,
      stock: true,
      type:  true,
      images: { where: { isMain: true }, take: 1 }
    }
  }
}

// ─── Récupérer le panier avec calcul du total ─────────────────
const getCart = async (userId) => {
  // Trouver OU créer le panier de l'utilisateur
  const cart = await prisma.cart.findUnique({
    where:   { userId },
    include: { items: { include: { product: { include: { images: { where: { isMain: true }, take: 1 } } } } } }
  })

  if (!cart) {
    // Créer le panier si inexistant (cas rare)
    return prisma.cart.create({
      data:    { userId },
      include: { items: true }
    })
  }

  // Calculer les totaux
  const subtotal     = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const FREE_THRESHOLD = parseFloat(process.env.FREE_DELIVERY_THRESHOLD) || 50000
  const DELIVERY_COST  = parseFloat(process.env.DELIVERY_COST)           || 2500
  const deliveryCost = subtotal >= FREE_THRESHOLD ? 0 : DELIVERY_COST
  const total        = subtotal + deliveryCost

  return { ...cart, subtotal, deliveryCost, total, itemCount: cart.items.reduce((s, i) => s + i.quantity, 0) }
}

// ─── Ajouter un article au panier ────────────────────────────
const addItem = async (userId, productId, quantity = 1) => {
  // 1. Vérifier que le produit existe et est en stock
  const product = await prisma.product.findUnique({
    where:  { id: productId, isActive: true },
    select: { id: true, price: true, stock: true, name: true }
  })

  if (!product) {
    const err = new Error('Produit introuvable ou indisponible')
    err.statusCode = 404
    throw err
  }

  if (product.stock < quantity) {
    const err = new Error(`Stock insuffisant. Disponible : ${product.stock}`)
    err.statusCode = 400
    throw err
  }

  // 2. Trouver le panier (créer si nécessaire)
  let cart = await prisma.cart.findUnique({ where: { userId } })
  if (!cart) {
    cart = await prisma.cart.create({ data: { userId } })
  }

  // 3. Vérifier si le produit est déjà dans le panier
  const existingItem = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId: cart.id, productId } }
  })

  if (existingItem) {
    // Mettre à jour la quantité
    const newQty = existingItem.quantity + quantity
    if (newQty > product.stock) {
      const err = new Error(`Stock insuffisant. Disponible : ${product.stock}`)
      err.statusCode = 400
      throw err
    }
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data:  { quantity: newQty }
    })
  } else {
    // Ajouter le nouvel article
    // On sauvegarde le prix actuel pour les archives
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity, price: product.price }
    })
  }

  return getCart(userId)
}

// ─── Modifier la quantité d'un article ────────────────────────
const updateItem = async (userId, productId, quantity) => {
  const cart = await prisma.cart.findUnique({ where: { userId } })
  if (!cart) {
    const err = new Error('Panier introuvable')
    err.statusCode = 404
    throw err
  }

  if (quantity <= 0) {
    // Si quantité = 0 ou négative → supprimer l'article
    return removeItem(userId, productId)
  }

  // Vérifier le stock disponible
  const product = await prisma.product.findUnique({ where: { id: productId }, select: { stock: true } })
  if (product && quantity > product.stock) {
    const err = new Error(`Stock insuffisant. Disponible : ${product.stock}`)
    err.statusCode = 400
    throw err
  }

  await prisma.cartItem.updateMany({
    where: { cartId: cart.id, productId },
    data:  { quantity }
  })

  return getCart(userId)
}

// ─── Supprimer un article du panier ──────────────────────────
const removeItem = async (userId, productId) => {
  const cart = await prisma.cart.findUnique({ where: { userId } })
  if (!cart) return

  await prisma.cartItem.deleteMany({
    where: { cartId: cart.id, productId }
  })

  return getCart(userId)
}

// ─── Vider le panier ──────────────────────────────────────────
const clearCart = async (userId) => {
  const cart = await prisma.cart.findUnique({ where: { userId } })
  if (!cart) return

  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } })
  return getCart(userId)
}

module.exports = { getCart, addItem, updateItem, removeItem, clearCart }