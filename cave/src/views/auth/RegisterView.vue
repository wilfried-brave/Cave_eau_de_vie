<template>
  <!--
    REGISTER VIEW — Eau de Vie · Cave & Spiritueux
    ✅ Vue 3 Composition API + Tailwind
    ✅ Split-screen inversé : formulaire à gauche, image à droite
    ✅ Cohérent avec AppNavbar / AppFooter (cave-*, gold-*)
    ✅ Formulaire multi-champs avec validation inline
  -->
  <div class="min-h-screen flex font-sans bg-cave-900 overflow-hidden">

    <!-- ── PANNEAU GAUCHE — FORMULAIRE ───────────────────── -->
    <div class="w-full lg:w-[55%] flex flex-col items-center justify-center
                px-6 sm:px-12 xl:px-20 py-16 relative">

      <!-- Fond texturé subtil -->
      <div class="absolute inset-0 bg-cave-800" />
      <div class="absolute inset-0 opacity-[0.015]"
           style="background-image: url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><path d=%22M30 0 L60 30 L30 60 L0 30 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%220.5%22/></svg>')" />

      <!-- Contenu formulaire -->
      <div class="relative z-10 w-full max-w-lg">

        <!-- Logo mobile uniquement -->
        <div class="lg:hidden text-center mb-10">
          <p class="font-serif text-gold-400 tracking-[0.22em] text-2xl font-bold"
             style="font-family: 'Playfair Display', Georgia, serif">
            EAU DE VIE
          </p>
          <div class="w-12 h-px bg-gold-400/30 mx-auto mt-2" />
        </div>

        <!-- Titre -->
        <div class="mb-9">
          <p class="text-gold-400 text-[0.65rem] tracking-[0.25em] uppercase mb-2">
            Rejoignez-nous
          </p>
          <h1 class="text-cave-100 text-3xl font-semibold leading-tight"
              style="font-family: 'Playfair Display', Georgia, serif">
            Créer votre compte
          </h1>
          <p class="text-cave-400 text-[0.82rem] mt-2 leading-relaxed">
            Commandes express, favoris sauvegardés, offres en avant-première.
          </p>
        </div>

        <!-- Formulaire -->
        <form @submit.prevent="handleRegister" novalidate class="space-y-5">

          <!-- Prénom + Nom -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em]
                            uppercase mb-2 font-medium">Prénom</label>
              <input
                v-model="form.firstName"
                type="text"
                autocomplete="given-name"
                placeholder="Jean"
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       px-4 py-3.5 outline-none placeholder:text-cave-600
                       transition-all duration-200"
                :class="errors.firstName
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
              <p v-if="errors.firstName" class="text-red-400 text-[0.68rem] mt-1 flex items-center gap-1">
                <span>✗</span> {{ errors.firstName }}
              </p>
            </div>
            <div>
              <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em]
                            uppercase mb-2 font-medium">Nom</label>
              <input
                v-model="form.lastName"
                type="text"
                autocomplete="family-name"
                placeholder="Dupont"
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       px-4 py-3.5 outline-none placeholder:text-cave-600
                       transition-all duration-200"
                :class="errors.lastName
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
              <p v-if="errors.lastName" class="text-red-400 text-[0.68rem] mt-1 flex items-center gap-1">
                <span>✗</span> {{ errors.lastName }}
              </p>
            </div>
          </div>

          <!-- Email -->
          <div>
            <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em]
                          uppercase mb-2 font-medium">Adresse e-mail</label>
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
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       pl-10 pr-4 py-3.5 outline-none placeholder:text-cave-600
                       transition-all duration-200"
                :class="errors.email
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
            </div>
            <p v-if="errors.email" class="text-red-400 text-[0.72rem] mt-1.5 flex items-center gap-1">
              <span>✗</span> {{ errors.email }}
            </p>
          </div>

          <!-- Téléphone -->
          <div>
            <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em]
                          uppercase mb-2 font-medium">Téléphone <span class="text-cave-600 normal-case tracking-normal">(optionnel)</span></label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </span>
              <input
                v-model="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="+237 6XX XXX XXX"
                class="w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100
                       text-[0.84rem] pl-10 pr-4 py-3.5 outline-none placeholder:text-cave-600
                       focus:border-gold-400 hover:border-cave-500 transition-all duration-200"
              />
            </div>
          </div>

          <!-- Mot de passe -->
          <div>
            <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em]
                          uppercase mb-2 font-medium">Mot de passe</label>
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
                autocomplete="new-password"
                placeholder="Au moins 8 caractères"
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       pl-10 pr-11 py-3.5 outline-none placeholder:text-cave-600
                       transition-all duration-200"
                :class="errors.password
                  ? 'border-red-500/60 focus:border-red-400'
                  : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
              <button type="button" @click="showPassword = !showPassword"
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
            <!-- Barre force mot de passe -->
            <div v-if="form.password" class="mt-2 flex gap-1">
              <div v-for="i in 4" :key="i"
                   class="flex-1 h-1 rounded-full transition-all duration-300"
                   :class="passwordStrength >= i ? passwordStrengthColor : 'bg-cave-600/30'" />
            </div>
            <p v-if="form.password" class="text-[0.68rem] mt-1"
               :class="passwordStrengthTextColor">
              {{ passwordStrengthLabel }}
            </p>
            <p v-if="errors.password" class="text-red-400 text-[0.72rem] mt-1.5 flex items-center gap-1">
              <span>✗</span> {{ errors.password }}
            </p>
          </div>

          <!-- Confirmation mot de passe -->
          <div>
            <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em]
                          uppercase mb-2 font-medium">Confirmer le mot de passe</label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </span>
              <input
                v-model="form.confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="Répétez votre mot de passe"
                class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                       pl-10 pr-4 py-3.5 outline-none placeholder:text-cave-600
                       transition-all duration-200"
                :class="errors.confirmPassword
                  ? 'border-red-500/60 focus:border-red-400'
                  : passwordsMatch
                    ? 'border-emerald-500/50 focus:border-emerald-400'
                    : 'border-cave-600/60 focus:border-gold-400 hover:border-cave-500'"
              />
              <span v-if="passwordsMatch && form.confirmPassword"
                    class="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-400 text-xs">✓</span>
            </div>
            <p v-if="errors.confirmPassword" class="text-red-400 text-[0.72rem] mt-1.5 flex items-center gap-1">
              <span>✗</span> {{ errors.confirmPassword }}
            </p>
          </div>

          <!-- CGV + Majorité -->
          <div class="space-y-3 pt-1">
            <div class="flex items-start gap-3">
              <button type="button" @click="form.acceptTerms = !form.acceptTerms"
                class="shrink-0 mt-0.5 border flex items-center justify-center
                       transition-all duration-200 bg-transparent cursor-pointer p-0 rounded"
                :class="form.acceptTerms ? 'bg-gold-400 border-gold-400' : 'border-cave-500 bg-cave-700/50'"
                style="width: 18px; height: 18px; min-width: 18px;">
                <svg v-if="form.acceptTerms" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1a0f07" stroke-width="3.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </button>
              <span class="text-cave-400 text-[0.78rem] leading-snug cursor-pointer select-none"
                    @click="form.acceptTerms = !form.acceptTerms">
                J'accepte les
                <router-link to="/cgv" class="text-gold-400 hover:text-gold-200 no-underline transition-colors">
                  Conditions Générales de Vente
                </router-link>
                et la
                <router-link to="/confidentialite" class="text-gold-400 hover:text-gold-200 no-underline transition-colors">
                  Politique de confidentialité
                </router-link>
              </span>
            </div>
            <p v-if="errors.acceptTerms" class="text-red-400 text-[0.68rem] flex items-center gap-1 pl-6">
              <span>✗</span> {{ errors.acceptTerms }}
            </p>

            <div class="flex items-start gap-3">
              <button type="button" @click="form.isAdult = !form.isAdult"
                class="shrink-0 mt-0.5 border flex items-center justify-center
                       transition-all duration-200 bg-transparent cursor-pointer p-0 rounded"
                :class="form.isAdult ? 'bg-gold-400 border-gold-400' : 'border-cave-500 bg-cave-700/50'"
                style="width: 18px; height: 18px; min-width: 18px;">
                <svg v-if="form.isAdult" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1a0f07" stroke-width="3.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </button>
              <span class="text-cave-400 text-[0.78rem] leading-snug cursor-pointer select-none"
                    @click="form.isAdult = !form.isAdult">
                🔞 Je certifie avoir <strong class="text-cave-200">18 ans ou plus</strong> et résider au Cameroun
              </span>
            </div>
            <p v-if="errors.isAdult" class="text-red-400 text-[0.68rem] flex items-center gap-1 pl-6">
              <span>✗</span> {{ errors.isAdult }}
            </p>
          </div>

          <!-- Erreur globale -->
          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
          >
            <div v-if="globalError"
                 class="bg-red-500/10 border border-red-500/30 rounded px-4 py-3
                        text-red-400 text-[0.78rem] flex items-center gap-2">
              <span class="shrink-0">✗</span>
              {{ globalError }}
            </div>
          </Transition>

          <!-- Bouton submit -->
          <button
            type="submit"
            :disabled="isLoading"
            class="w-full bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                   text-[0.82rem] uppercase py-4 rounded transition-all duration-200
                   border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
                   relative group"
            style="letter-spacing: 0.12em;">
            <span v-if="!isLoading" class="flex items-center justify-center gap-2">
              Créer mon compte
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                   class="group-hover:translate-x-0.5 transition-transform duration-200">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Création en cours…
            </span>
          </button>
        </form>

        <!-- Lien Login -->
        <p class="text-center text-cave-400 text-[0.82rem] mt-7">
          Déjà un compte ?
          <router-link to="/login"
            class="text-gold-400 hover:text-gold-200 font-semibold no-underline
                   transition-colors duration-200 ml-1">
            Se connecter
          </router-link>
        </p>

      </div>
    </div>

    <!-- ── PANNEAU DROIT — IMAGE IMMERSIVE ───────────────── -->
    <div class="hidden lg:flex lg:w-[45%] relative flex-col items-center justify-center overflow-hidden">

      <!-- Image bouteilles cave luxe -->
      <img
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85&auto=format&fit=crop"
        alt="Spiritueux de prestige"
        class="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      <!-- Overlays profondeur -->
      <div class="absolute inset-0 bg-gradient-to-bl from-cave-900/70 via-cave-900/50 to-cave-800/30" />
      <div class="absolute inset-0 bg-gradient-to-t from-cave-900/95 via-cave-900/20 to-transparent" />

      <!-- Grain -->
      <div class="absolute inset-0 opacity-[0.06] pointer-events-none"
           style="background-image: url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/><feColorMatrix type=%22saturate%22 values=%220%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%221%22/></svg>')" />

      <!-- Contenu overlay droit -->
      <div class="relative z-10 px-12 text-center">
        <!-- Logo -->
        <div class="mb-10">
          <p class="font-serif text-gold-400 tracking-[0.25em] text-4xl font-bold mb-2"
             style="font-family: 'Playfair Display', Georgia, serif; text-shadow: 0 2px 40px rgba(0,0,0,0.8)">
            EAU DE VIE
          </p>
          <div class="w-20 h-px bg-gold-400/40 mx-auto" />
        </div>

        <!-- Avantages membre -->
        <div class="text-left space-y-5 max-w-xs mx-auto">
          <p class="text-gold-400/60 text-[0.62rem] tracking-[0.25em] uppercase text-center mb-6">
            Avantages membres
          </p>
          <div v-for="perk in perks" :key="perk.title"
               class="flex items-start gap-3.5">
            <span class="text-gold-400 text-lg shrink-0 mt-0.5">{{ perk.icon }}</span>
            <div>
              <p class="text-cave-100 text-[0.82rem] font-medium"
                 style="text-shadow: 0 1px 12px rgba(0,0,0,0.7)">
                {{ perk.title }}
              </p>
              <p class="text-cave-400 text-[0.72rem] mt-0.5 leading-snug">
                {{ perk.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Ligne déco bas droite -->
      <div class="absolute bottom-8 left-8 right-8 flex items-center gap-3 opacity-20">
        <div class="flex-1 h-px bg-gold-400" />
        <span class="text-gold-400 text-xs tracking-widest">✦</span>
        <div class="flex-1 h-px bg-gold-400" />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
// import { useAuthStore } from '@/stores/auth'

defineOptions({ name: 'RegisterView' })

const router = useRouter()
// const authStore = useAuthStore()

const isLoading    = ref(false)
const showPassword = ref(false)
const globalError  = ref('')

const form = reactive({
  firstName:       '',
  lastName:        '',
  email:           '',
  phone:           '',
  password:        '',
  confirmPassword: '',
  acceptTerms:     false,
  isAdult:         false,
})

const errors = reactive({
  firstName:       '',
  lastName:        '',
  email:           '',
  password:        '',
  confirmPassword: '',
  acceptTerms:     '',
  isAdult:         '',
})

// Force du mot de passe
const passwordStrength = computed((): number => {
  const p = form.password
  if (!p) return 0
  let score = 0
  if (p.length >= 8)          score++
  if (/[A-Z]/.test(p))        score++
  if (/[0-9]/.test(p))        score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  return score
})
const passwordStrengthColor = computed(() => {
  const map = ['', 'bg-red-500', 'bg-orange-400', 'bg-yellow-400', 'bg-emerald-400']
  return map[passwordStrength.value] ?? 'bg-cave-600/30'
})
const passwordStrengthTextColor = computed(() => {
  const map = ['', 'text-red-400', 'text-orange-400', 'text-yellow-400', 'text-emerald-400']
  return map[passwordStrength.value] ?? ''
})
const passwordStrengthLabel = computed(() => {
  const map = ['', 'Très faible', 'Faible', 'Moyen', 'Fort']
  return map[passwordStrength.value] ?? ''
})
const passwordsMatch = computed(() =>
  form.password.length > 0 && form.password === form.confirmPassword
)

function validate(): boolean {
  Object.keys(errors).forEach(k => (errors as any)[k] = '')
  let ok = true

  if (!form.firstName.trim()) { errors.firstName = 'Requis.'; ok = false }
  if (!form.lastName.trim())  { errors.lastName  = 'Requis.'; ok = false }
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
  } else if (form.password.length < 8) {
    errors.password = 'Minimum 8 caractères.'
    ok = false
  }
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Veuillez confirmer votre mot de passe.'
    ok = false
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas.'
    ok = false
  }
  if (!form.acceptTerms) { errors.acceptTerms = 'Vous devez accepter les CGV.'; ok = false }
  if (!form.isAdult)     { errors.isAdult     = 'Vous devez être majeur(e) pour commander.'; ok = false }
  return ok
}

async function handleRegister() {
  globalError.value = ''
  if (!validate()) return

  isLoading.value = true
  try {
    // 🟡 MOCK — simulé localement
    await new Promise(r => setTimeout(r, 1200))

    // 🔌 VRAI APPEL — décommenter quand backend prêt
    // await authStore.register({ ...form })

    router.push('/account?welcome=1')
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Une erreur est survenue. Veuillez réessayer.'
    globalError.value = msg
  } finally {
    isLoading.value = false
  }
}

const perks = [
  {
    icon: '🚚',
    title: 'Livraison prioritaire',
    desc:  'Yaoundé & Douala en express pour les membres.',
  },
  {
    icon: '⭐',
    title: 'Offres exclusives',
    desc:  'Ventes privées et nouveautés en avant-première.',
  },
  {
    icon: '🎁',
    title: 'Cadeaux & coffrets',
    desc:  'Suggestions personnalisées pour chaque occasion.',
  },
  {
    icon: '📱',
    title: 'Paiement mobile',
    desc:  'MTN Money & Orange Money, simple et sécurisé.',
  },
  {
    icon: '🍷',
    title: 'Conseils sommelier',
    desc:  'Recommandations sur mesure par nos experts.',
  },
]
</script>