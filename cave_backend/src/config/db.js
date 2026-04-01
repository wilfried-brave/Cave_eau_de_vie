// ═══════════════════════════════════════════════════════════
//  config/db.js — Instance unique Prisma Client
//
//  Prisma est un ORM (Object-Relational Mapper) qui génère
//  un client typé à partir du schema.prisma.
//  On exporte une seule instance pour éviter les connexions
//  multiples à la base de données (problème courant en dev
//  avec le hot-reload de nodemon).
// ═══════════════════════════════════════════════════════════
const { PrismaClient } = require('@prisma/client')

// En développement, nodemon redémarre souvent le serveur.
// On stocke l'instance dans global pour la réutiliser
// et éviter l'erreur "too many connections".
const prisma = global.prisma || new PrismaClient({
  log: process.env.NODE_ENV === 'development'
    ? ['query', 'info', 'warn', 'error']  // Logs SQL visibles en dev
    : ['error'],                           // Seulement les erreurs en prod
})

if (process.env.NODE_ENV === 'development') {
  global.prisma = prisma
}

module.exports = prisma