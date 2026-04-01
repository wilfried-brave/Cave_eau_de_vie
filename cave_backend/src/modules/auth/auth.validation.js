// ═══════════════════════════════════════════════════════════
//  auth/auth.validation.js — Règles de validation des données
//
//  Express-validator vérifie les données AVANT d'appeler
//  le contrôleur. Si une règle échoue, on retourne une
//  erreur 422 avec les détails des champs invalides.
// ═══════════════════════════════════════════════════════════
const { body, validationResult } = require('express-validator')
const { errorResponse } = require('../../utils/apiResponse')

// ─── Middleware : Vérifier les résultats de validation ────────
// À appeler après les règles dans les routes
const validate = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Données invalides', 422, errors.array())
  }
  next()
}

// ─── Règles : Inscription ─────────────────────────────────────
const registerRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Le nom est obligatoire')
    .isLength({ min: 2, max: 100 }).withMessage('Le nom doit faire entre 2 et 100 caractères'),

  body('email')
    .trim()
    .notEmpty().withMessage('L\'email est obligatoire')
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Le mot de passe est obligatoire')
    .isLength({ min: 6 }).withMessage('Le mot de passe doit faire au moins 6 caractères')
    .matches(/\d/).withMessage('Le mot de passe doit contenir au moins un chiffre'),

  body('phone')
    .optional()
    .isMobilePhone('any').withMessage('Numéro de téléphone invalide'),
]

// ─── Règles : Connexion ───────────────────────────────────────
const loginRules = [
  body('email')
    .trim()
    .notEmpty().withMessage('L\'email est obligatoire')
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Le mot de passe est obligatoire'),
]

// ─── Règles : Mise à jour du profil ───────────────────────────
const updateProfileRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Le nom doit faire entre 2 et 100 caractères'),

     body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),

  body('phone')
    .optional()
    .isMobilePhone('any').withMessage('Numéro de téléphone invalide'),

  body('city')
    .optional()
    .trim(),

  body('birthday')
    .optional()
    .isISO8601().withMessage('Format de date invalide (AAAA-MM-JJ)'),
]
// ─── Règles : Mot de passe oublié ────────────────────────────
const forgotPasswordRules = [
  body('email')
    .trim()
    .notEmpty().withMessage('L\'email est obligatoire')
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),
]

// ─── Règles : Réinitialiser le mot de passe ───────────────────
const resetPasswordRules = [
  body('token')
    .notEmpty().withMessage('Token manquant'),

  body('password')
    .notEmpty().withMessage('Le mot de passe est obligatoire')
    .isLength({ min: 6 }).withMessage('Au moins 6 caractères')
    .matches(/\d/).withMessage('Le mot de passe doit contenir au moins un chiffre'),
]

// ─── Règles : Changer le mot de passe (connecté) ─────────────
const changePasswordRules = [
  body('oldPassword')
    .notEmpty().withMessage('L\'ancien mot de passe est obligatoire'),

  body('newPassword')
    .notEmpty().withMessage('Le nouveau mot de passe est obligatoire')
    .isLength({ min: 6 }).withMessage('Au moins 6 caractères')
    .matches(/\d/).withMessage('Doit contenir au moins un chiffre'),
]

module.exports = {
  validate,
  registerRules,
  loginRules,
  updateProfileRules,
  forgotPasswordRules,
  resetPasswordRules,
  changePasswordRules,
}