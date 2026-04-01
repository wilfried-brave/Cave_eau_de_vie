// ═══════════════════════════════════════════════════════════
//  products/products.controller.js
// ═══════════════════════════════════════════════════════════
const service = require('./products.service')
const { successResponse } = require('../../utils/apiResponse')

const getAll        = async (req, res, next) => { try { const data = await service.getAll(req.query);         return successResponse(res, 'Produits récupérés', data) } catch (e) { next(e) } }
const getFeatured   = async (req, res, next) => { try { const data = await service.getFeatured();             return successResponse(res, 'Produits vedettes',  data) } catch (e) { next(e) } }
const getNew        = async (req, res, next) => { try { const data = await service.getNew();                  return successResponse(res, 'Nouveautés',          data) } catch (e) { next(e) } }
const getPromo      = async (req, res, next) => { try { const data = await service.getPromo();                return successResponse(res, 'Promotions',          data) } catch (e) { next(e) } }
const getById       = async (req, res, next) => { try { const data = await service.getById(req.params.id);   return successResponse(res, 'Produit récupéré',   data) } catch (e) { next(e) } }
const getRelated    = async (req, res, next) => { try { const data = await service.getRelated(req.params.id);return successResponse(res, 'Produits similaires', data) } catch (e) { next(e) } }
const getCategories = async (req, res, next) => { try { const data = await service.getCategories();          return successResponse(res, 'Catégories',          data) } catch (e) { next(e) } }
const create        = async (req, res, next) => { try { const data = await service.create(req.body);         return successResponse(res, 'Produit créé',        data, 201) } catch (e) { next(e) } }
const update        = async (req, res, next) => { try { const data = await service.update(req.params.id, req.body); return successResponse(res, 'Produit mis à jour', data) } catch (e) { next(e) } }
const remove        = async (req, res, next) => { try { await service.remove(req.params.id);                 return successResponse(res, 'Produit désactivé') } catch (e) { next(e) } }

module.exports = { getAll, getFeatured, getNew, getPromo, getById, getRelated, getCategories, create, update, remove }