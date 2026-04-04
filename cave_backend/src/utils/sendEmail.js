// ═══════════════════════════════════════════════════════════
//  utils/sendEmail.js — Service d'envoi d'emails (corrigé)
//
//  PROBLÈME RÉSOLU :
//  ❌ Avant : host + port + service:'gmail' en même temps → conflit
//  ✅ Après : utiliser SEULEMENT service:'gmail' OU seulement host+port
//
//  Pour Gmail avec mot de passe d'application :
//    → Utiliser service:'gmail' SANS host/port
//    → SMTP_PASS = mot de passe d'application (16 caractères sans espaces)
//
//  Comment créer le mot de passe d'application Gmail :
//  1. Aller sur https://myaccount.google.com/security
//  2. Activer la validation en 2 étapes (obligatoire)
//  3. Aller sur https://myaccount.google.com/apppasswords
//  4. Choisir "Autre (nom personnalisé)" → taper "Cave Eau de Vie"
//  5. Copier le mot de passe généré (16 caractères)
//  6. Dans .env : SMTP_PASS=abcdabcdabcdabcd (SANS espaces)
// ═══════════════════════════════════════════════════════════
const nodemailer = require('nodemailer')

// ─── Créer le transporteur ────────────────────────────────────
// ✅ CORRECTION : utiliser service:'gmail' SEUL (sans host/port)
// Nodemailer connaît déjà les paramètres de Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,  // ton.email@gmail.com
    pass: process.env.SMTP_PASS,  // mot de passe d'application (16 caractères)
  },
})

// ─── Vérifier la connexion SMTP au démarrage ─────────────────
// Appelé dans server.js pour détecter les erreurs tôt
const verifyEmailConfig = async () => {
  try {
    await transporter.verify()
    console.log('✅ Service email configuré (Gmail SMTP)')
  } catch (err) {
    // L'email échoue silencieusement en dev pour ne pas bloquer
    console.warn('⚠️  Email non configuré :', err.message)
    console.warn('   Les emails (reset password, confirmation commande) ne seront pas envoyés.')
    console.warn('   Vérifie SMTP_USER et SMTP_PASS dans ton .env')
  }
}

// ─── Email : Réinitialisation de mot de passe ────────────────
const sendPasswordResetEmail = async (email, name, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM,
    to:      email,
    subject: 'Réinitialisation de votre mot de passe — Cave Eau de Vie',
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #2C1810;">
        <div style="background: #1A0A0A; padding: 24px; text-align: center;">
          <h1 style="color: #C9A96E; font-size: 22px; margin: 0; letter-spacing: 0.15em;">EAU DE VIE</h1>
          <p style="color: #7A6355; font-size: 11px; margin: 4px 0 0; letter-spacing: 0.2em;">CAVE &amp; SPIRITUEUX · CAMEROUN</p>
        </div>
        <div style="padding: 32px 24px; background: #F8F4EE;">
          <h2 style="font-size: 20px; color: #2C1810; margin-bottom: 16px;">Bonjour ${name},</h2>
          <p style="line-height: 1.7; color: #4A3028; margin-bottom: 24px;">
            Vous avez demandé la réinitialisation de votre mot de passe.
            Cliquez sur le bouton ci-dessous. Ce lien est valable pendant <strong>1 heure</strong>.
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${resetUrl}"
               style="background: #C9A96E; color: #1A0A0A; padding: 14px 32px;
                      text-decoration: none; font-weight: bold; font-size: 13px;
                      letter-spacing: 0.1em; text-transform: uppercase; border-radius: 4px;
                      display: inline-block;">
              Réinitialiser mon mot de passe
            </a>
          </div>
          <p style="color: #7A6355; font-size: 12px; line-height: 1.6;">
            Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.
          </p>
          <p style="color: #7A6355; font-size: 11px; margin-top: 16px; word-break: break-all;">
            Lien : <a href="${resetUrl}" style="color: #C9A96E;">${resetUrl}</a>
          </p>
        </div>
        <div style="background: #1A0A0A; padding: 16px; text-align: center;">
          <p style="color: #4A3028; font-size: 11px; margin: 0;">
            © ${new Date().getFullYear()} Cave Eau de Vie · Yaoundé, Cameroun
          </p>
        </div>
      </div>
    `,
  })
}

// ─── Email : Confirmation de commande ────────────────────────
const sendOrderConfirmationEmail = async (email, name, order) => {
  const itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #F0E8DC; color: #2C1810;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #F0E8DC; text-align: center; color: #7A6355;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #F0E8DC; text-align: right; color: #2C1810; font-weight: bold;">
        ${new Intl.NumberFormat('fr-CM').format(item.price * item.quantity)} FCFA
      </td>
    </tr>
  `).join('')

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM,
    to:      email,
    subject: `Confirmation de commande ${order.reference} — Cave Eau de Vie`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #2C1810;">
        <div style="background: #1A0A0A; padding: 24px; text-align: center;">
          <h1 style="color: #C9A96E; font-size: 22px; margin: 0; letter-spacing: 0.15em;">EAU DE VIE</h1>
          <p style="color: #7A6355; font-size: 11px; margin: 4px 0 0; letter-spacing: 0.2em;">CAVE &amp; SPIRITUEUX · CAMEROUN</p>
        </div>
        <div style="padding: 32px 24px; background: #F8F4EE;">
          <h2 style="color: #2C1810; font-size: 20px; margin-bottom: 8px;">Merci pour votre commande, ${name} !</h2>
          <p style="color: #7A6355; font-size: 14px; margin-bottom: 24px;">
            Commande <strong style="color: #C9A96E;">${order.reference}</strong> confirmée. Nous préparons votre colis avec soin.
          </p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <thead>
              <tr style="background: #1A0A0A;">
                <th style="padding: 10px; text-align: left; color: #C9A96E; font-size: 11px; text-transform: uppercase;">Produit</th>
                <th style="padding: 10px; text-align: center; color: #C9A96E; font-size: 11px; text-transform: uppercase;">Qté</th>
                <th style="padding: 10px; text-align: right; color: #C9A96E; font-size: 11px; text-transform: uppercase;">Prix</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
            <tfoot>
              <tr>
                <td colspan="2" style="padding: 10px; text-align: right; font-weight: bold; color: #2C1810;">Total :</td>
                <td style="padding: 10px; text-align: right; font-weight: bold; color: #C9A96E; font-size: 16px;">
                  ${new Intl.NumberFormat('fr-CM').format(order.total)} FCFA
                </td>
              </tr>
            </tfoot>
          </table>
          <p style="background: #E8D5A3; padding: 12px 16px; border-radius: 4px; font-size: 13px; color: #2C1810;">
            📦 Livraison estimée : <strong>24 à 48 heures</strong> à Yaoundé et Douala.
          </p>
        </div>
        <div style="background: #1A0A0A; padding: 16px; text-align: center;">
          <p style="color: #4A3028; font-size: 11px; margin: 0;">
            © ${new Date().getFullYear()} Cave Eau de Vie · contact@eaudevie-cave.cm
          </p>
        </div>
      </div>
    `,
  })
}

module.exports = {
  transporter,
  verifyEmailConfig,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
}