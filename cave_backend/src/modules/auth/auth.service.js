// ═══════════════════════════════════════════════════════════
//  auth/auth.service.js — Logique métier authentification
//
//  Le SERVICE contient la logique pure (sans req/res).
//  Le CONTRÔLEUR appelle le service et retourne la réponse HTTP.
//  Cette séparation facilite les tests et la réutilisation.
// ═══════════════════════════════════════════════════════════
const bcrypt  = require('bcryptjs')
const { v4: uuidv4 } = require('uuid')
const prisma  = require('../../config/db')
const { generateAccessToken, generateRefreshToken } = require('../../utils/generateToken')
const { sendPasswordResetEmail } = require('../../utils/sendEmail')

// ─── Inscription ──────────────────────────────────────────────
const register = async ({ name, email, password, phone }) => {
  // 1. Vérifier si l'email est déjà utilisé
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    const err = new Error('Cet email est déjà utilisé')
    err.statusCode = 409
    throw err
  }

  // 2. Hasher le mot de passe avec bcrypt
  //    Le chiffre 12 = "salt rounds" → plus c'est élevé,
  //    plus c'est sécurisé (mais plus lent). 10-12 est standard.
  const hashedPassword = await bcrypt.hash(password, 12)

  // 3. Créer l'utilisateur en base de données
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, phone },
    select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true }
  })

  // 4. Créer un panier vide pour le nouvel utilisateur
  await prisma.cart.create({ data: { userId: user.id } })

  // 5. Générer les tokens d'authentification
  const accessToken  = generateAccessToken(user.id, user.role)
  const refreshToken = await generateRefreshToken(user.id)

  return { user, accessToken, refreshToken }
}

// ─── Connexion ────────────────────────────────────────────────
const login = async ({ email, password }) => {
  // 1. Chercher l'utilisateur par email
  //    On inclut le password pour la comparaison (normalement exclu)
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    // Message vague volontairement → sécurité (enumeration attack)
    const err = new Error('Email ou mot de passe incorrect')
    err.statusCode = 401
    throw err
  }

  // 2. Vérifier que le compte est actif
  if (!user.isActive) {
    const err = new Error('Compte désactivé. Contactez le support.')
    err.statusCode = 403
    throw err
  }

  // 3. Comparer le mot de passe avec le hash stocké
  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    const err = new Error('Email ou mot de passe incorrect')
    err.statusCode = 401
    throw err
  }

  // 4. Générer les tokens
  const accessToken  = generateAccessToken(user.id, user.role)
  const refreshToken = await generateRefreshToken(user.id)

  // 5. Retourner sans le mot de passe
  const { password: _, ...userWithoutPassword } = user
  return { user: userWithoutPassword, accessToken, refreshToken }
}

// ─── Récupérer tous les utilisateurs (Admin) ──────────────────
const getAllUsers = async () => {
  return await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true
    }
  })
}

const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(id) }, // On force l'ID en nombre
    select: { id: true, name: true, email: true, phone: true, role: true, city: true, birthday: true }
  });
  if (!user) {
    const err = new Error('Utilisateur non trouvé');
    err.statusCode = 404;
    throw err;
  }
  return user;
}

// ─── Mettre à jour le profil ──────────────────────────────────
const updateProfile = async (userId, data) => {
  // On met à jour l'utilisateur et on retourne les infos fraîches (sans le password)
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: data,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      city: true,
      birthday: true,
      role: true,
      updatedAt: true
    }
  })

  return updatedUser
}

// ─── Rafraîchir le token d'accès ──────────────────────────────
const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    const err = new Error('Refresh token manquant')
    err.statusCode = 401
    throw err
  }

  // Chercher le token en base de données
  const storedToken = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: { select: { id: true, role: true, isActive: true } } }
  })

  // Vérifier l'existence et l'expiration
  if (!storedToken || storedToken.expiresAt < new Date()) {
    if (storedToken) {
      // Nettoyer le token expiré
      await prisma.refreshToken.delete({ where: { id: storedToken.id } })
    }
    const err = new Error('Session expirée. Veuillez vous reconnecter.')
    err.statusCode = 401
    throw err
  }

  // Vérifier que le compte est toujours actif
  if (!storedToken.user.isActive) {
    const err = new Error('Compte désactivé')
    err.statusCode = 403
    throw err
  }

  // Générer un nouveau access token
  const newAccessToken = generateAccessToken(storedToken.user.id, storedToken.user.role)
  return { accessToken: newAccessToken }
}

// ─── Déconnexion ──────────────────────────────────────────────
const logout = async (refreshToken) => {
  if (!refreshToken) return

  // Supprimer le refresh token de la base de données
  // Le client doit aussi supprimer le token côté frontend (localStorage)
  await prisma.refreshToken.deleteMany({ where: { token: refreshToken } })
}

// ─── Mot de passe oublié ──────────────────────────────────────
// ─── Mot de passe oublié (version corrigée) ───────────────────
const forgotPassword = async (email) => {
  const { v4: uuidv4 } = require('uuid')
  const prisma = require('../../config/db')
  const { sendPasswordResetEmail } = require('../../utils/sendEmail')
 
  const user = await prisma.user.findUnique({ where: { email } })
 
  // Toujours retourner la même réponse (sécurité)
  if (!user) return { message: 'Si cet email existe, un lien a été envoyé.' }
 
  // 1. Générer le token
  const token = uuidv4()
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + 1)
 
  // 2. Invalider les anciens tokens
  await prisma.passwordReset.updateMany({
    where: { userId: user.id, used: false },
    data:  { used: true }
  })
 
  // 3. Sauvegarder le nouveau token en BDD
  await prisma.passwordReset.create({
    data: { token, userId: user.id, expiresAt }
  })
 
  // 4. Envoyer l'email — ISOLÉ dans un try/catch
  //    ✅ Si l'email échoue → le token existe quand même en BDD
  //    ✅ La route retourne 200 au lieu de 500
  try {
    await sendPasswordResetEmail(user.email, user.name, token)
    console.log(`📧 Email reset envoyé à ${user.email}`)
  } catch (emailErr) {
    // En développement : afficher le lien en console pour tester sans email
    console.error('⚠️  Erreur envoi email reset:', emailErr.message)
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`
    console.log(`🔗 LIEN DE TEST (dev uniquement) : ${resetUrl}`)
  }
 
  return { message: 'Si cet email existe, un lien a été envoyé.' }
}
 


// ─── Réinitialiser le mot de passe ───────────────────────────
const resetPassword = async (token, newPassword) => {
  // 1. Chercher le token de reset en base
  const resetRecord = await prisma.passwordReset.findUnique({
    where: { token },
    include: { user: true }
  })

  // 2. Vérifier validité (existe, non utilisé, non expiré)
  if (
    !resetRecord ||
    resetRecord.used ||
    resetRecord.expiresAt < new Date()
  ) {
    const err = new Error('Lien invalide ou expiré. Veuillez recommencer.')
    err.statusCode = 400
    throw err
  }

  // 3. Hasher le nouveau mot de passe
  const hashedPassword = await bcrypt.hash(newPassword, 12)

  // 4. Mettre à jour le mot de passe de l'utilisateur
  await prisma.user.update({
    where: { id: resetRecord.userId },
    data:  { password: hashedPassword }
  })

  // 5. Marquer le token comme utilisé (ne peut être réutilisé)
  await prisma.passwordReset.update({
    where: { id: resetRecord.id },
    data:  { used: true }
  })

  // 6. Invalider tous les refresh tokens de l'utilisateur
  //    (déconnecter de partout pour sécurité)
  await prisma.refreshToken.deleteMany({
    where: { userId: resetRecord.userId }
  })

  return { message: 'Mot de passe réinitialisé avec succès.' }
}

// ─── Changer le mot de passe (utilisateur connecté) ──────────
const changePassword = async (userId, oldPassword, newPassword) => {
  // 1. Récupérer l'utilisateur avec son mot de passe
  const user = await prisma.user.findUnique({ where: { id: userId } })

  // 2. Vérifier l'ancien mot de passe
  const isMatch = await bcrypt.compare(oldPassword, user.password)
  if (!isMatch) {
    const err = new Error('Ancien mot de passe incorrect')
    err.statusCode = 400
    throw err
  }

  // 3. Hasher et sauvegarder le nouveau
  const hashedPassword = await bcrypt.hash(newPassword, 12)
  await prisma.user.update({
    where: { id: userId },
    data:  { password: hashedPassword }
  })

  return { message: 'Mot de passe mis à jour avec succès.' }
}

module.exports = {
  register,
  login,
  getAllUsers,
  getUserById,  
  updateProfile,
  refreshAccessToken,
  logout,
  forgotPassword,
  resetPassword,
  changePassword,
}