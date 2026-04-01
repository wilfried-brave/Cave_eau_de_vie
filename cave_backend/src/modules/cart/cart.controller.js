// cart/cart.controller.js
const service = require('./cart.service')
const { successResponse } = require('../../utils/apiResponse')

const getCart    = async (req, res, next) => { try { const data = await service.getCart(req.user.id);                                                   return successResponse(res, 'Panier récupéré',    data) } catch (e) { next(e) } }
const addItem    = async (req, res, next) => { try { const { productId, quantity } = req.body; const data = await service.addItem(req.user.id, parseInt(productId), parseInt(quantity) || 1); return successResponse(res, 'Article ajouté', data) } catch (e) { next(e) } }
const updateItem = async (req, res, next) => { try { const { productId, quantity } = req.body; const data = await service.updateItem(req.user.id, parseInt(productId), parseInt(quantity)); return successResponse(res, 'Quantité mise à jour', data) } catch (e) { next(e) } }
const removeItem = async (req, res, next) => { try { const data = await service.removeItem(req.user.id, parseInt(req.params.productId));                return successResponse(res, 'Article retiré',     data) } catch (e) { next(e) } }
const clearCart  = async (req, res, next) => { try { const data = await service.clearCart(req.user.id);                                                  return successResponse(res, 'Panier vidé',        data) } catch (e) { next(e) } }

module.exports = { getCart, addItem, updateItem, removeItem, clearCart }