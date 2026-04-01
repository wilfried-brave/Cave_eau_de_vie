// ═══════════════════════════════════════════════════════════
//  orders/orders.service.js — Logique métier commandes
//
//  Flux d'une commande :
//  1. Client passe commande  → statut EN_ATTENTE
//  2. Admin confirme         → statut CONFIRMEE
//  3. Admin prépare          → statut EN_PREPARATION
//  4. Livreur prend en charge→ statut EN_LIVRAISON
//  5. Livraison effectuée    → statut LIVRE
//  (ou annulation à n'importe quelle étape → ANNULEE)
// ═══════════════════════════════════════════════════════════
const prisma = require('../../config/db')
const { sendOrderConfirmationEmail } = require('../../utils/sendEmail')

// ─── Générer une référence unique lisible ─────────────────────
// Format : EDV-2025-1001 (année + ID auto-incrémenté)
const generateReference = async () => {
  const year  = new Date().getFullYear()
  const count = await prisma.order.count()
  const num   = String(count + 1).padStart(4, '0')  // ex: 0001
  return `EDV-${year}-${num}`
}

// ─── Créer une commande ───────────────────────────────────────
const create = async (userId, { addressId, paymentMethod, notes }) => {
  // 1. Récupérer le panier avec ses articles
  const cart = await prisma.cart.findUnique({
    where:   { userId },
    include: {
      items: {
        include: {
          product: { select: { id: true, name: true, price: true, stock: true, isActive: true } }
        }
      }
    }
  })

  if (!cart || cart.items.length === 0) {
    const err = new Error('Votre panier est vide')
    err.statusCode = 400
    throw err
  }

  // 2. Vérifier le stock de chaque article
  for (const item of cart.items) {
    if (!item.product.isActive) {
      const err = new Error(`Le produit "${item.product.name}" n'est plus disponible`)
      err.statusCode = 400
      throw err
    }
    if (item.product.stock < item.quantity) {
      const err = new Error(`Stock insuffisant pour "${item.product.name}". Disponible : ${item.product.stock}`)
      err.statusCode = 400
      throw err
    }
  }

  // 3. Calculer les montants
  const subtotal     = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const FREE_THRESHOLD = parseFloat(process.env.FREE_DELIVERY_THRESHOLD) || 50000
  const DELIVERY_COST  = parseFloat(process.env.DELIVERY_COST)           || 2500
  const deliveryCost = subtotal >= FREE_THRESHOLD ? 0 : DELIVERY_COST
  const total        = subtotal + deliveryCost

  // 4. Générer la référence
  const reference = await generateReference()

  // 5. Créer la commande + items + tracking initial (transaction atomique)
  //    Une "transaction" garantit que TOUT réussit ou TOUT échoue.
  //    Si la mise à jour du stock échoue, la commande n'est pas créée.
  const order = await prisma.$transaction(async (tx) => {

    // Créer la commande
    const newOrder = await tx.order.create({
      data: {
        reference,
        userId,
        addressId: addressId ? parseInt(addressId) : null,
        paymentMethod,
        notes,
        subtotal,
        deliveryCost,
        total,
        items: {
          create: cart.items.map(item => ({
            productId: item.productId,
            name:      item.product.name,    // Snapshot du nom au moment de la commande
            price:     item.price,           // Snapshot du prix
            quantity:  item.quantity,
          }))
        },
        tracking: {
          create: {
            status:  'EN_ATTENTE',
            message: 'Commande reçue, en attente de confirmation.',
            location: 'Système'
          }
        }
      },
      include: {
        items:    { include: { product: { select: { name: true } } } },
        address:  true,
        tracking: { orderBy: { createdAt: 'desc' } }
      }
    })

    // Décrémenter le stock de chaque produit commandé
    for (const item of cart.items) {
      await tx.product.update({
        where: { id: item.productId },
        data:  { stock: { decrement: item.quantity } }
      })
    }

    // Vider le panier après commande
    await tx.cartItem.deleteMany({ where: { cartId: cart.id } })

    return newOrder
  })

  // 6. Envoyer l'email de confirmation (hors transaction)
  try {
    const user = await prisma.user.findUnique({
      where:  { id: userId },
      select: { name: true, email: true }
    })
    await sendOrderConfirmationEmail(user.email, user.name, order)
  } catch (emailErr) {
    // L'email échoue silencieusement (la commande est quand même créée)
    console.error('Erreur envoi email confirmation:', emailErr.message)
  }

  return order
}

// ─── Historique des commandes d'un utilisateur ────────────────
const getUserOrders = async (userId, query = {}) => {
  const page  = parseInt(query.page)  || 1
  const limit = parseInt(query.limit) || 10
  const skip  = (page - 1) * limit

  const where = { userId }
  if (query.status) where.status = query.status

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        items:   { include: { product: { include: { images: { where: { isMain: true }, take: 1 } } } } },
        address: { select: { label: true, city: true, street: true } },
        tracking: { orderBy: { createdAt: 'desc' }, take: 1 }
      }
    }),
    prisma.order.count({ where })
  ])

  return {
    orders,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) }
  }
}

// ─── Détail d'une commande ────────────────────────────────────
const getById = async (orderId, userId, isAdmin = false) => {
  const where = { id: parseInt(orderId) }
  // Un client ne peut voir QUE ses propres commandes
  if (!isAdmin) where.userId = userId

  const order = await prisma.order.findFirst({
    where,
    include: {
      items:    { include: { product: { include: { images: { where: { isMain: true }, take: 1 } } } } },
      address:  true,
      user:     isAdmin ? { select: { id: true, name: true, email: true, phone: true } } : false,
      tracking: { orderBy: { createdAt: 'asc' } }   // Chronologique pour la timeline
    }
  })

  if (!order) {
    const err = new Error('Commande introuvable')
    err.statusCode = 404
    throw err
  }

  return order
}

// ─── Annuler une commande (client) ────────────────────────────
const cancel = async (orderId, userId) => {
  const order = await prisma.order.findFirst({
    where:   { id: parseInt(orderId), userId },
    include: { items: true }
  })

  if (!order) {
    const err = new Error('Commande introuvable')
    err.statusCode = 404
    throw err
  }

  // On ne peut annuler que les commandes EN_ATTENTE
  if (!['EN_ATTENTE'].includes(order.status)) {
    const err = new Error('Cette commande ne peut plus être annulée. Contactez le support.')
    err.statusCode = 400
    throw err
  }

  // Annuler + remettre le stock en transaction
  return prisma.$transaction(async (tx) => {
    // Mettre à jour le statut
    const updated = await tx.order.update({
      where: { id: order.id },
      data:  {
        status: 'ANNULEE',
        tracking: {
          create: {
            status:  'ANNULEE',
            message: 'Commande annulée par le client.',
          }
        }
      },
      include: { tracking: { orderBy: { createdAt: 'desc' } } }
    })

    // Remettre le stock
    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data:  { stock: { increment: item.quantity } }
      })
    }

    return updated
  })
}

// ─── Mettre à jour le statut (Admin uniquement) ───────────────
const updateStatus = async (orderId, status, message, location) => {
  // Messages par défaut selon le statut
  const defaultMessages = {
    CONFIRMEE:       'Commande confirmée. Préparation en cours.',
    EN_PREPARATION:  'Votre commande est en cours de préparation.',
    EN_LIVRAISON:    'Votre commande est en route vers vous !',
    LIVRE:           'Commande livrée avec succès. Merci pour votre achat !',
    ANNULEE:         'Commande annulée.',
    REMBOURSE:       'Remboursement effectué.',
  }

  return prisma.order.update({
    where: { id: parseInt(orderId) },
    data: {
      status,
      // Mettre à jour le statut de paiement si livré
      ...(status === 'LIVRE' ? { paymentStatus: 'PAYE' } : {}),
      tracking: {
        create: {
          status,
          message:  message || defaultMessages[status] || status,
          location: location || null,
        }
      }
    },
    include: {
      tracking: { orderBy: { createdAt: 'desc' } },
      user:     { select: { name: true, email: true } }
    }
  })
}

// ─── Suivi de livraison (timeline) ───────────────────────────
const getTracking = async (orderId, userId, isAdmin = false) => {
  const where = { id: parseInt(orderId) }
  if (!isAdmin) where.userId = userId

  const order = await prisma.order.findFirst({
    where,
    include: {
      tracking: { orderBy: { createdAt: 'asc' } },
      address:  { select: { city: true, street: true } }
    }
  })

  if (!order) {
    const err = new Error('Commande introuvable')
    err.statusCode = 404
    throw err
  }

  return {
    reference:   order.reference,
    status:      order.status,
    address:     order.address,
    timeline:    order.tracking,
    createdAt:   order.createdAt,
  }
}

// ─── Toutes les commandes (Admin) ────────────────────────────
const getAllAdmin = async (query = {}) => {
  const page   = parseInt(query.page)   || 1
  const limit  = parseInt(query.limit)  || 20
  const skip   = (page - 1) * limit
  const where  = {}

  if (query.status)  where.status  = query.status
  if (query.userId)  where.userId  = parseInt(query.userId)
  if (query.search) {
    where.reference = { contains: query.search, mode: 'insensitive' }
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        user:    { select: { id: true, name: true, email: true, phone: true } },
        address: { select: { city: true, street: true } },
        items:   { select: { name: true, quantity: true, price: true } },
        tracking: { orderBy: { createdAt: 'desc' }, take: 1 }
      }
    }),
    prisma.order.count({ where })
  ])

  return { orders, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } }
}

module.exports = { create, getUserOrders, getById, cancel, updateStatus, getTracking, getAllAdmin }