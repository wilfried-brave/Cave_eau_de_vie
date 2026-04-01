// reviews/reviews.controller.js
const service = require('./reviews.service')
const { successResponse } = require('../../utils/apiResponse')

const getByProduct = async (req, res, next) => { try { const d = await service.getByProduct(req.params.productId, req.query); return successResponse(res, 'Avis récupérés',  d) } catch(e){next(e)} }
const create       = async (req, res, next) => { try { const d = await service.create(req.user.id, req.params.productId, req.body); return successResponse(res, d.message, d.review, 201) } catch(e){next(e)} }
const approve      = async (req, res, next) => { try { const d = await service.approve(req.params.id);  return successResponse(res, 'Avis approuvé', d) } catch(e){next(e)} }
const remove       = async (req, res, next) => { try { await service.remove(req.params.id);             return successResponse(res, 'Avis supprimé') } catch(e){next(e)} }
const getPending   = async (req, res, next) => { try { const d = await service.getPending();            return successResponse(res, 'Avis en attente', d) } catch(e){next(e)} }

module.exports = { getByProduct, create, approve, remove, getPending }