// ============================================================
// vite.config.js
// Configuration Vite avec proxy vers le backend Node.js.
//
// En développement, toutes les requêtes vers /api sont
// automatiquement redirigées vers http://localhost:3000
// → Évite les erreurs CORS sans toucher au backend.
//
// En production, c'est nginx ou votre serveur qui gère le proxy.
// ============================================================

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],

  resolve: {
    alias: {
      // '@/' pointe vers './src/' dans tous les imports
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  server: {
    port: 5173, // Port du serveur de développement Vite

    proxy: {
      // Toutes les requêtes commençant par /api → redirigées vers le backend
      '/api': {
        target:       'http://localhost:3000', // ← Port de ton backend Express
        changeOrigin: true,                   // Modifier le header Origin
        secure:       false,                  // Pas de vérification SSL en dev
        // Optionnel : afficher les requêtes proxiées dans le terminal
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq, req) => {
            console.log(`[PROXY] ${req.method} ${req.url} → http://localhost:3000${req.url}`)
          })
        },
      },
    },
  },
})