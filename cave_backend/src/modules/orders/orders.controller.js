// ═══════════════════════════════════════════════════════════
//  orders/orders.controller.js
// ═══════════════════════════════════════════════════════════
const service = require('./orders.service')
const { successResponse } = require('../../utils/apiResponse')

// POST /api/orders — Passer une commande
const create = async (req, res, next) => {
  try {
    const data = await service.create(req.user.id, req.body)
    return successResponse(res, 'Commande passée avec succès !', data, 201)
  } catch (e) { next(e) }
}

// GET /api/orders — Historique du client
const getUserOrders = async (req, res, next) => {
  try {
    const data = await service.getUserOrders(req.user.id, req.query)
    return successResponse(res, 'Commandes récupérées', data)
  } catch (e) { next(e) }
}

// GET /api/orders/:id — Détail d'une commande
const getById = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'ADMIN'
    const data = await service.getById(req.params.id, req.user.id, isAdmin)
    return successResponse(res, 'Commande récupérée', data)
  } catch (e) { next(e) }
}

// POST /api/orders/:id/cancel — Annuler une commande
const cancel = async (req, res, next) => {
  try {
    const data = await service.cancel(req.params.id, req.user.id)
    return successResponse(res, 'Commande annulée', data)
  } catch (e) { next(e) }
}

// GET /api/orders/:id/tracking — Suivi de livraison
const getTracking = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'ADMIN'
    const data = await service.getTracking(req.params.id, req.user.id, isAdmin)
    return successResponse(res, 'Suivi récupéré', data)
  } catch (e) { next(e) }
}

// ── Admin ──────────────────────────────────────────────────
// GET /api/orders/admin/all — Toutes les commandes
const getAllAdmin = async (req, res, next) => {
  try {
    const data = await service.getAllAdmin(req.query)
    return successResponse(res, 'Toutes les commandes', data)
  } catch (e) { next(e) }
}

// PUT /api/orders/admin/:id/status — Changer le statut
const updateStatus = async (req, res, next) => {
  try {
    const { status, message, location } = req.body
    const data = await service.updateStatus(req.params.id, status, message, location)
    return successResponse(res, 'Statut mis à jour', data)
  } catch (e) { next(e) }
}

module.exports = { create, getUserOrders, getById, cancel, getTracking, getAllAdmin, updateStatus }