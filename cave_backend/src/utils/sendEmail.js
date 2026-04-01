// ═══════════════════════════════════════════════════════════
//  utils/sendEmail.js — Service d'envoi d'emails
//
//  Utilise Nodemailer avec SMTP (Gmail ou autre).
//  Deux emails sont envoyés dans l'application :
//    1. Réinitialisation de mot de passe
//    2. Confirmation de commande
// ═══════════════════════════════════════════════════════════
const nodemailer = require('nodemailer')

// ─── Créer le transporteur SMTP ──────────────────────────────
// Le transporteur est l'objet qui se connecte au serveur SMTP
// et envoie les emails.
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: false,           // false = STARTTLS (port 587), true = SSL (port 465)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

// ─── Email : Réinitialisation de mot de passe ────────────────
const sendPasswordResetEmail = async (email, name, resetToken) => {
  // Construire le lien de réinitialisation
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM,
    to:      email,
    subject: 'Réinitialisation de votre mot de passe — Cave Eau de Vie',
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #2C1810;">
        <div style="background: #1A0A0A; padding: 24px; text-align: center;">
          <h1 style="color: #C9A96E; font-size: 22px; margin: 0; letter-spacing: 0.15em;">
            EAU DE VIE
          </h1>
          <p style="color: #7A6355; font-size: 11px; margin: 4px 0 0; letter-spacing: 0.2em;">
            CAVE &amp; SPIRITUEUX · CAMEROUN
          </p>
        </div>

        <div style="padding: 32px 24px; background: #F8F4EE;">
          <h2 style="font-size: 20px; color: #2C1810; margin-bottom: 16px;">
            Bonjour ${name},
          </h2>
          <p style="line-height: 1.7; color: #4A3028; margin-bottom: 24px;">
            Vous avez demandé la réinitialisation de votre mot de passe.
            Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe.
            Ce lien est valable pendant <strong>1 heure</strong>.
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
            Votre mot de passe ne sera pas modifié.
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
  // Construire le tableau des articles
  const itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #F0E8DC; color: #2C1810;">
        ${item.name}
      </td>
      <td style="padding: 10px; border-bottom: 1px solid #F0E8DC; text-align: center; color: #7A6355;">
        ${item.quantity}
      </td>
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
          <h2 style="color: #2C1810; font-size: 20px; margin-bottom: 8px;">
            Merci pour votre commande, ${name} !
          </h2>
          <p style="color: #7A6355; font-size: 14px; margin-bottom: 24px;">
            Commande <strong style="color: #C9A96E;">${order.reference}</strong> confirmée.
            Nous préparons votre colis avec soin.
          </p>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <thead>
              <tr style="background: #1A0A0A;">
                <th style="padding: 10px; text-align: left; color: #C9A96E; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;">Produit</th>
                <th style="padding: 10px; text-align: center; color: #C9A96E; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;">Qté</th>
                <th style="padding: 10px; text-align: right; color: #C9A96E; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;">Prix</th>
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
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
}