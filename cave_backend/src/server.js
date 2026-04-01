// server.js — dotenv DOIT être la toute première ligne
require('dotenv').config()

// Vérification immédiate des variables critiques
const REQUIRED = ['JWT_SECRET', 'DATABASE_URL']
const missing  = REQUIRED.filter(v => !process.env[v])
if (missing.length > 0) {
  console.error('❌ Variables .env manquantes :', missing.join(', '))
  process.exit(1)
}

const app    = require('./app')
const prisma = require('./config/db')
const PORT   = process.env.PORT || 3000

const startServer = async () => {
  try {
    await prisma.$connect()
    console.log('✅ Base de données connectée')

    const server = app.listen(PORT, () => {
      console.log('')
      console.log('🍷 ═══════════════════════════════════════════')
      console.log('   Cave Eau de Vie — API Backend')
      console.log(`   🌍 http://localhost:${PORT}`)
      console.log(`   📊 Mode : ${process.env.NODE_ENV}`)
      console.log(`   🔗 Health : http://localhost:${PORT}/api/health`)
      console.log('🍷 ═══════════════════════════════════════════')
    })

    const gracefulShutdown = async (signal) => {
      console.log(`\n⚠️  Signal ${signal} — Arrêt propre...`)
      server.close(async () => {
        await prisma.$disconnect()
        console.log('👋 Serveur arrêté')
        process.exit(0)
      })
      setTimeout(() => process.exit(1), 10000)
    }

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
    process.on('SIGINT',  () => gracefulShutdown('SIGINT'))
    process.on('unhandledRejection', (r) => console.error('❌ Unhandled:', r))
    process.on('uncaughtException',  (e) => { console.error('❌ Uncaught:', e); process.exit(1) })

  } catch (err) {
    console.error('❌ Impossible de démarrer :', err.message)
    await prisma.$disconnect()
    process.exit(1)
  }
}

startServer()