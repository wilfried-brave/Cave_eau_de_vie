// ═══════════════════════════════════════════════════════════
//  users/users.controller.js
// ═══════════════════════════════════════════════════════════
const service = require('./users.service')
const { successResponse } = require('../../utils/apiResponse')

// ── Profil ────────────────────────────────────────────────────
const getProfile    = async (req, res, next) => { try { const d = await service.getProfile(req.user.id);           return successResponse(res, 'Profil récupéré',     d) } catch(e){next(e)} }
const updateProfile = async (req, res, next) => { try { const d = await service.updateProfile(req.user.id, req.body); return successResponse(res, 'Profil mis à jour',   d) } catch(e){next(e)} }
const deleteProfile = async (req, res, next) => { try { await service.deleteProfile(req.user.id);             return successResponse(res, 'Compte supprimé') } catch(e){next(e)} }  
// ── Adresses ──────────────────────────────────────────────────
const getAddresses  = async (req, res, next) => { try { const d = await service.getAddresses(req.user.id);          return successResponse(res, 'Adresses récupérées', d) } catch(e){next(e)} }
const addAddress    = async (req, res, next) => { try { const d = await service.addAddress(req.user.id, req.body);  return successResponse(res, 'Adresse ajoutée',     d, 201) } catch(e){next(e)} }
const updateAddress = async (req, res, next) => { try { const d = await service.updateAddress(req.user.id, req.params.id, req.body); return successResponse(res, 'Adresse mise à jour', d) } catch(e){next(e)} }
const deleteAddress = async (req, res, next) => { try { await service.deleteAddress(req.user.id, req.params.id);   return successResponse(res, 'Adresse supprimée') } catch(e){next(e)} }

// ── Favoris ───────────────────────────────────────────────────
const getFavorites  = async (req, res, next) => { try { const d = await service.getFavorites(req.user.id);          return successResponse(res, 'Favoris récupérés',   d) } catch(e){next(e)} }
const addFavorite   = async (req, res, next) => { try { const d = await service.addFavorite(req.user.id, req.params.productId); return successResponse(res, 'Ajouté aux favoris', d) } catch(e){next(e)} }
const removeFavorite= async (req, res, next) => { try { const d = await service.removeFavorite(req.user.id, req.params.productId); return successResponse(res, 'Retiré des favoris',d) } catch(e){next(e)} }

// ── Notifications ─────────────────────────────────────────────
const getNotifications       = async (req, res, next) => { try { const d = await service.getNotifications(req.user.id);         return successResponse(res, 'Notifications', d) } catch(e){next(e)} }
const markNotifRead          = async (req, res, next) => { try { await service.markNotificationRead(req.user.id, req.params.id); return successResponse(res, 'Notification lue') } catch(e){next(e)} }
const markAllNotifsRead      = async (req, res, next) => { try { await service.markAllNotificationsRead(req.user.id);            return successResponse(res, 'Toutes lues') } catch(e){next(e)} }

// ── Admin ─────────────────────────────────────────────────────
const getAllAdmin  = async (req, res, next) => { try { const d = await service.getAllAdmin(req.query);      return successResponse(res, 'Utilisateurs',      d) } catch(e){next(e)} }
const toggleActive= async (req, res, next) => { try { const d = await service.toggleActive(req.params.id); return successResponse(res, 'Statut mis à jour', d) } catch(e){next(e)} }
const deleteUser  = async (req, res, next) => { try { await service.deleteUser(req.params.id);             return successResponse(res, 'Compte supprimé') } catch(e){next(e)} }

module.exports = {
  getProfile, updateProfile, deleteProfile, deleteUser, // Un utilisateur peut supprimer son propre compte
  getAddresses, addAddress, updateAddress, deleteAddress,
  getFavorites, addFavorite, removeFavorite,
  getNotifications, markNotifRead, markAllNotifsRead,
  getAllAdmin, toggleActive, deleteUser,
}