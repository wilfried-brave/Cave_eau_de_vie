// newsletter/newsletter.controller.js
const service = require('./newsletter.service')
const { successResponse } = require('../../utils/apiResponse')

const subscribe   = async (req, res, next) => { try { const d = await service.subscribe(req.body.email);   return successResponse(res, d.message) } catch(e){next(e)} }
const unsubscribe = async (req, res, next) => { try { const d = await service.unsubscribe(req.body.email); return successResponse(res, d.message) } catch(e){next(e)} }
const getAll      = async (req, res, next) => { try { const d = await service.getAll(req.query);            return successResponse(res, 'Abonnés', d) } catch(e){next(e)} }

module.exports = { subscribe, unsubscribe, getAll }