<template>
  <!--
    LOGIN VIEW — Eau de Vie · Cave & Spiritueux
    Connecté au backend via le store Pinia useAuthStore
    POST /api/auth/login
  -->
  <div class="min-h-screen flex font-sans bg-cave-900 overflow-hidden">

    <!-- ── PANNEAU GAUCHE — IMAGE IMMERSIVE ──────────────── -->
    <div class="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=85&auto=format&fit=crop"
        alt="Cave à vins"
        class="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-br from-cave-900/80 via-cave-900/60 to-cave-800/40" />
      <div class="absolute inset-0 bg-gradient-to-t from-cave-900/90 via-transparent to-transparent" />
      <div class="absolute inset-0 opacity-[0.06] pointer-events-none"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/><feColorMatrix type=%22saturate%22 values=%220%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%221%22/></svg>')" />

      <div class="relative z-10 px-14 text-center">
        <div class="mb-10">
          <p class="font-serif text-gold-400 tracking-[0.25em] text-4xl font-bold mb-2"
             style="font-family:'Playfair Display',Georgia,serif;text-shadow:0 2px 40px rgba(0,0,0,0.8)">
            EAU DE VIE
          </p>
          <div class="w-20 h-px bg-gold-400/40 mx-auto" />
          <p class="text-cave-400 text-[0.62rem] tracking-[0.32em] uppercase mt-3">
            Cave &amp; Spiritueux · Cameroun
          </p>
        </div>
        <blockquote class="max-w-xs mx-auto">
          <p class="font-serif text-cave-200 text-xl leading-relaxed italic mb-4"
             style="font-family:'Playfair Display',Georgia,serif;text-shadow:0 2px 20px rgba(0,0,0,0.6)">
            «&nbsp;Le vin est la partie intellectuelle d'un repas.&nbsp;»
          </p>
          <cite class="text-gold-400/70 text-[0.7rem] tracking-[0.15em] uppercase not-italic">
            — Alexandre Dumas
          </cite>
        </blockquote>
        <div class="flex justify-center gap-4 mt-14 flex-wrap">
          <div class="flex items-center gap-2 text-cave-400 text-[0.72rem]">
            <span class="text-gold-400">✦</span> Livraison Yaoundé &amp; Douala
          </div>
          <div class="flex items-center gap-2 text-cave-400 text-[0.72rem]">
            <span class="text-gold-400">✦</span> +500 références
          </div>
          <div class="flex items-center gap-2 text-cave-400 text-[0.72rem]">
            <span class="text-gold-400">✦</span> MTN &amp; Orange Money
          </div>
        </div>
      </div>
      <div class="absolute bottom-8 left-8 right-8 flex items-center gap-3 opacity-20">
        <div class="flex-1 h-px bg-gold-400" />
        <span class="text-gold-400 text-xs tracking-widest">✦</span>
        <div class="flex-1 h-px bg-gold-400" />
      </div>
    </div>

    <!-- ── PANNEAU DROIT — FORMULAIRE ────────────────────── -->
    <div class="w-full lg:w-1/2 flex flex-col items-center justify-center
                px-6 sm:px-12 xl:px-20 py-16 relative">
      <div class="absolute inset-0 bg-cave-800" />
      <div class="absolute inset-0 opacity-[0.015]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><path d=%22M30 0 L60 30 L30 60 L0 30 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%220.5%22/></svg>')" />

      <div class="relative z-10 w-full max-w-md">

        <!-- Logo mobile -->
        <div class="lg:hidden text-center mb-10">
          <p class="font-serif text-gold-400 tracking-[0.22em] text-2xl font-bold"
             style="font-family:'Playfair Display',Georgia,serif">EAU DE VIE</p>
          <div class="w-12 h-px bg-gold-400/30 mx-auto mt-2" />
        </div>

        <!-- Titre -->
        <div class="mb-10">
          <p class="text-gold-400 text-[0.65rem] tracking-[0.25em] uppercase mb-2">Bienvenue</p>
          <h1 class="text-cave-100 text-3xl font-semibold leading-tight"
              style="font-family:'Playfair Display',Georgia,serif">
            Connexion à votre espace
          </h1>
          <p class="text-cave-400 text-[0.82rem] mt-2 leading-relaxed">
            Accédez à vos commandes, favoris et avantages exclusifs.
          </p>
        </div>

        <!-- ── Message de session expirée ── -->
        <Transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="opacity-0 -translate-y-1"
          enter-to-class="opacity-100 translate-y-0">
          <div v-if="sessionExpired"
               class="bg-amber-500/10 border border-amber-500/30 rounded px-4 py-3 mb-6
                      text-amber-400 text-[0.78rem] flex items-center gap-2">
            <span class="shrink-0">⚠</span>
            Votre session a expiré. Veuillez vous reconnecter.
          </div>
        </Transition>

        <!-- Formulaire -->
        <form @submit.prevent="handleLogin" class="space-y-5" novalidate>

          <!-- Email -->
          <div>
            <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase mb-2 font-medium">
              Adresse e-mail
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <input
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="votre@email.com"
                required
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       pl-10 pr-4 py-3.5 outline-none placeholder:text-cave-600 transition-all duration-200"
                :class="errors.email ? 'border-red-500/60 focus:border-red-400' : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
            </div>
            <p v-if="errors.email" class="text-red-400 text-[0.72rem] mt-1.5 flex items-center gap-1">
              <span>✗</span> {{ errors.email }}
            </p>
          </div>

          <!-- Mot de passe -->
          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase font-medium">
                Mot de passe
              </label>
              <router-link
                to="/forgot-password"
                class="text-gold-400/70 hover:text-gold-300 text-[0.72rem] no-underline transition-colors duration-200">
                Mot de passe oublié ?
              </router-link>
            </div>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="••••••••"
                required
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       pl-10 pr-11 py-3.5 outline-none placeholder:text-cave-600 transition-all duration-200"
                :class="errors.password ? 'border-red-500/60 focus:border-red-400' : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3.5 top-1/2 -translate-y-1/2 text-cave-500
                       hover:text-cave-300 transition-colors duration-200
                       bg-transparent border-none cursor-pointer p-0">
                <svg v-if="!showPassword" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
                <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>
            <p v-if="errors.password" class="text-red-400 text-[0.72rem] mt-1.5 flex items-center gap-1">
              <span>✗</span> {{ errors.password }}
            </p>
          </div>

          <!-- Se souvenir -->
          <div class="flex items-center gap-2.5">
            <button
              type="button"
              @click="form.remember = !form.remember"
              class="shrink-0 border flex items-center justify-center
                     transition-all duration-200 bg-transparent cursor-pointer p-0 rounded"
              :class="form.remember ? 'bg-gold-400 border-gold-400' : 'border-cave-500 bg-cave-700/50 hover:border-cave-400'"
              style="width:18px;height:18px;">
              <svg v-if="form.remember" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1a0f07" stroke-width="3.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </button>
            <span class="text-cave-400 text-[0.78rem] cursor-pointer select-none"
                  @click="form.remember = !form.remember">
              Se souvenir de moi
            </span>
          </div>

          <!-- Erreur globale (réponse API) -->
          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0">
            <div v-if="globalError"
                 class="bg-red-500/10 border border-red-500/30 rounded px-4 py-3
                        text-red-400 text-[0.78rem] flex items-center gap-2">
              <span class="shrink-0">✗</span> {{ globalError }}
            </div>
          </Transition>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="authStore.isLoading"
            class="w-full bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                   text-[0.82rem] tracking-[0.14em] uppercase py-4 rounded
                   transition-all duration-200 border-none cursor-pointer
                   disabled:opacity-50 disabled:cursor-not-allowed group"
            style="letter-spacing:0.12em;">
            <span v-if="!authStore.isLoading" class="flex items-center justify-center gap-2">
              Se connecter
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                   class="group-hover:translate-x-0.5 transition-transform duration-200">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Connexion en cours…
            </span>
          </button>
        </form>

        <!-- Séparateur -->
        <div class="flex items-center gap-3 my-7">
          <div class="flex-1 h-px bg-cave-600/40" />
          <span class="text-cave-600 text-[0.68rem] tracking-widest uppercase">ou</span>
          <div class="flex-1 h-px bg-cave-600/40" />
        </div>

        <p class="text-center text-cave-400 text-[0.82rem]">
          Pas encore de compte ?
          <router-link to="/register"
            class="text-gold-400 hover:text-gold-200 font-semibold no-underline transition-colors duration-200 ml-1">
            Créer un compte
          </router-link>
        </p>

        <p class="text-center text-cave-600 text-[0.65rem] mt-8 leading-relaxed">
          🔞 En vous connectant, vous confirmez avoir 18 ans ou plus.<br>
          La vente d'alcool est interdite aux mineurs.
        </p>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

defineOptions({ name: 'LoginView' })

const router  = useRouter()
const route   = useRoute()
const authStore = useAuthStore()

const showPassword   = ref(false)
const globalError    = ref('')
const sessionExpired = ref(false) // Afficher le bandeau si redirigé depuis ?session=expired

const form = reactive({
  email:    '',
  password: '',
  remember: false,
})

const errors = reactive({
  email:    '',
  password: '',
})

// Détecter si l'utilisateur a été redirigé après expiration de session
onMounted(() => {
  if (route.query.session === 'expired') {
    sessionExpired.value = true
  }
  // Si déjà connecté, rediriger vers le compte
  if (authStore.isAuthenticated) {
    router.replace('/account')
  }
})

// ── Validation côté client (avant l'appel API) ─────────────────
function validate(): boolean {
  errors.email    = ''
  errors.password = ''
  let ok = true

  if (!form.email) {
    errors.email = 'L\'adresse e-mail est requise.'
    ok = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Adresse e-mail invalide.'
    ok = false
  }
  if (!form.password) {
    errors.password = 'Le mot de passe est requis.'
    ok = false
  } else if (form.password.length < 6) {
    errors.password = 'Au moins 6 caractères requis.'
    ok = false
  }
  return ok
}

// ── Soumission — Appel réel vers POST /api/auth/login ──────────
async function handleLogin() {
  globalError.value = ''
  sessionExpired.value = false
  if (!validate()) return

  try {
    // Appel au store → service → API → backend
    await authStore.login({
      email:    form.email,
      password: form.password,
    })

    // Rediriger vers la page demandée ou vers /account
    const redirectTo = (route.query.redirect as string) || '/account'
    router.push(redirectTo)
  } catch (err: any) {
    // Le message d'erreur vient du backend via l'intercepteur Axios
    // Ex : "Identifiants invalides", "Compte désactivé"...
    globalError.value = err.message || 'Identifiants invalides. Veuillez réessayer.'
  }
}
</script>