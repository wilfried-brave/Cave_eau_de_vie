<template>
  <!--
    NAVBAR — sticky top-bar + nav principale
    ✅ 100% Tailwind — zéro <style scoped>
    ❌ SUPPRIMÉ sur topbar : "fixed" et "mx-auto" → le <header sticky> suffit
    ❌ SUPPRIMÉ sur nav    : "backdrop-blur-md"   → bug sur certains navigateurs
  -->
  <header class="sticky top-0 z-50">

    <!-- ── TOP BAR ──────────────────────────────────────── -->
    <div class="bg-cave-900 w-full text-cave-400 text-xs tracking-widest px-8 py-1.5
                flex justify-between items-center">
      <span>🚚 Livraison gratuite dès 50 000 FCFA · Yaoundé &amp; Douala</span>

      <div class="flex items-center gap-4">
        <span>📞 +237 6XX XXX XXX</span>
        <span class="opacity-20">|</span>

        <!-- Non connecté -->
        <router-link
          v-if="!authStore.isAuthenticated"
          to="/login"
          class="text-gold-400 hover:text-gold-200 no-underline transition-colors duration-200"
        >
          Connexion
        </router-link>

        <!-- Connecté -->
        <span v-else class="flex items-center gap-3">
          <span class="text-gold-200 font-medium">{{ authStore.userName }}</span>
          <button
            @click="handleLogout"
            class="text-gold-400 hover:text-gold-200 transition-colors duration-200
                   bg-transparent border-none cursor-pointer p-0 text-xs tracking-widest"
          >
            Déconnexion
          </button>
        </span>
      </div>
    </div>

    <!-- ── NAV PRINCIPALE ───────────────────────────────── -->
    <nav
      class="bg-cave-800 border-b border-gold-400/15 transition-shadow duration-300"
      :class="isScrolled ? 'shadow-[0_6px_32px_rgba(0,0,0,0.5)]' : ''"
    >
      <div class="max-w-screen-xl mx-auto px-8 h-16 flex items-center justify-between gap-8">

        <!-- LOGO -->
        <router-link to="/" class="flex flex-col leading-none shrink-0 no-underline group">
          <span class="font-serif text-gold-400 tracking-[0.18em] text-xl font-bold
                       group-hover:text-gold-200 transition-colors duration-200">
            EAU DE VIE
          </span>
          <span class="text-cave-500 text-[0.57rem] tracking-[0.28em] uppercase mt-0.5">
            Cave &amp; Spiritueux
          </span>
        </router-link>

        <!-- LIENS DESKTOP -->
        <ul class="hidden lg:flex items-center gap-0.5 flex-1 justify-center list-none m-0 p-0">
          <li
            v-for="item in navItems"
            :key="item.label"
            class="relative"
            @mouseenter="item.children ? (activeDropdown = item.label) : null"
            @mouseleave="activeDropdown = null"
          >
            <router-link
              :to="item.to"
              class="flex items-center gap-1 text-cave-300 text-[0.76rem] font-normal
                     tracking-widest uppercase px-3 py-2 rounded no-underline
                     hover:text-gold-400 hover:bg-gold-400/8 transition-all duration-200
                     [&.router-link-active]:text-gold-400 [&.router-link-active]:bg-gold-400/8"
            >
              {{ item.label }}
              <span v-if="item.children" class="text-[0.5rem] opacity-40 mt-px">▾</span>
            </router-link>

            <!-- DROPDOWN animé avec <Transition> Vue (pas de CSS) -->
            <Transition
              enter-active-class="transition-all duration-150 ease-out"
              enter-from-class="opacity-0 -translate-y-1.5 scale-[0.98]"
              enter-to-class="opacity-100 translate-y-0 scale-100"
              leave-active-class="transition-all duration-100 ease-in"
              leave-from-class="opacity-100 translate-y-0 scale-100"
              leave-to-class="opacity-0 -translate-y-1 scale-[0.98]"
            >
              <div
                v-if="item.children && activeDropdown === item.label"
                class="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2
                       bg-cave-700 border border-gold-400/20 rounded-xl
                       min-w-[260px] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.6)] z-50"
              >
                <router-link
                  v-for="child in item.children"
                  :key="child.label"
                  :to="child.to"
                  class="flex items-center gap-3 px-3 py-2.5 rounded-lg no-underline
                         hover:bg-gold-400/10 transition-colors duration-150 group"
                >
                  <span class="text-base w-6 text-center leading-none shrink-0">{{ child.icon }}</span>
                  <div class="min-w-0">
                    <span class="block text-gold-200 text-[0.82rem] font-medium
                                 group-hover:text-gold-400 transition-colors duration-150">
                      {{ child.label }}
                    </span>
                    <span class="block text-cave-500 text-[0.67rem] mt-0.5 truncate">
                      {{ child.desc }}
                    </span>
                  </div>
                </router-link>
              </div>
            </Transition>
          </li>
        </ul>

        <!-- ACTIONS DROITE -->
        <div class="flex items-center gap-0.5 shrink-0">

          <!-- Barre de recherche -->
          <div class="flex items-center">
            <Transition
              enter-active-class="transition-all duration-200 ease-out"
              enter-from-class="opacity-0 w-0 max-w-0"
              enter-to-class="opacity-100 w-44 max-w-[176px]"
              leave-active-class="transition-all duration-150 ease-in"
              leave-from-class="opacity-100 w-44 max-w-[176px]"
              leave-to-class="opacity-0 w-0 max-w-0"
            >
              <input
                v-if="searchOpen"
                ref="searchInput"
                v-model="searchQuery"
                type="text"
                placeholder="Rechercher…"
                class="bg-cave-700 border border-gold-400/25 rounded text-cave-100
                       text-[0.78rem] px-3 py-1.5 outline-none overflow-hidden
                       focus:border-gold-400 placeholder:text-cave-500
                       transition-colors duration-200"
                @keyup.enter="handleSearch"
                @keyup.esc="searchOpen = false"
              />
            </Transition>
            <button
              class="w-9 h-9 flex items-center justify-center rounded text-cave-400
                     hover:text-gold-400 hover:bg-gold-400/10 transition-all duration-200
                     bg-transparent border-none cursor-pointer"
              @click="toggleSearch"
              :title="searchOpen ? 'Fermer' : 'Rechercher'"
            >
              <!-- Loupe -->
              <svg v-if="!searchOpen" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <!-- Croix fermer -->
              <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <!-- Compte -->
          <router-link
            :to="authStore.isAuthenticated ? '/account' : '/login'"
            class="relative w-9 h-9 flex items-center justify-center rounded text-cave-400
                   hover:text-gold-400 hover:bg-gold-400/10 transition-all duration-200 no-underline"
            title="Mon compte"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <!-- Pastille connecté -->
            <span
              v-if="authStore.isAuthenticated"
              class="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-gold-400"
            />
          </router-link>

          <!-- Favoris -->
          <router-link
            to="/favoris"
            class="w-9 h-9 flex items-center justify-center rounded text-cave-400
                   hover:text-gold-400 hover:bg-gold-400/10 transition-all duration-200 no-underline"
            title="Mes favoris"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </router-link>

          <!-- Panier -->
          <button
            class="relative w-9 h-9 flex items-center justify-center rounded text-cave-400
                   hover:text-gold-400 hover:bg-gold-400/10 transition-all duration-200
                   bg-transparent border-none cursor-pointer"
            @click="cartStore.toggleCart()"
            title="Mon panier"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <!-- Badge panier -->
            <Transition
              enter-active-class="transition-all duration-200 ease-out"
              enter-from-class="opacity-0 scale-50"
              enter-to-class="opacity-100 scale-100"
            >
              <span
                v-if="cartStore.totalItems > 0"
                class="absolute -top-0.5 -right-0.5 bg-gold-400 text-cave-800
                       text-[0.55rem] font-bold min-w-[16px] h-4 rounded-full
                       flex items-center justify-center px-1 leading-none"
              >
                {{ cartStore.totalItems > 9 ? '9+' : cartStore.totalItems }}
              </span>
            </Transition>
          </button>

          <!-- Burger mobile -->
          <button
            class="lg:hidden flex flex-col justify-center gap-[5px] w-9 h-9
                   bg-transparent border-none cursor-pointer ml-1"
            @click="isMobileOpen = !isMobileOpen"
            aria-label="Menu navigation"
          >
            <span
              class="block h-px bg-cave-300 rounded transition-all duration-300 origin-center"
              :class="isMobileOpen ? 'w-5 translate-y-[6px] rotate-45' : 'w-5'"
            />
            <span
              class="block h-px bg-cave-300 rounded transition-all duration-300"
              :class="isMobileOpen ? 'w-0 opacity-0' : 'w-4'"
            />
            <span
              class="block h-px bg-cave-300 rounded transition-all duration-300 origin-center"
              :class="isMobileOpen ? 'w-5 -translate-y-[6px] -rotate-45' : 'w-5'"
            />
          </button>
        </div>
      </div>
    </nav>

    <!-- ── MENU MOBILE FULLSCREEN ────────────────────────── -->
    <Transition
      enter-active-class="transition-opacity duration-250 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMobileOpen"
        class="fixed inset-0 bg-cave-800 z-40 flex flex-col items-center justify-center lg:hidden"
      >
        <!-- Fermer -->
        <button
          class="absolute top-5 right-6 text-cave-400 hover:text-gold-400 text-2xl
                 bg-transparent border-none cursor-pointer transition-colors duration-200 leading-none"
          @click="isMobileOpen = false"
        >✕</button>

        <!-- Logo mobile -->
        <p class="font-serif text-gold-400 text-2xl tracking-[0.2em] mb-10 font-bold">
          EAU DE VIE
        </p>

        <!-- Liens -->
        <nav class="flex flex-col items-center w-full max-w-xs">
          <router-link
            v-for="item in navItems"
            :key="item.label"
            :to="item.to"
            class="w-full text-center text-cave-200 hover:text-gold-400 text-sm
                   tracking-[0.14em] uppercase no-underline py-4 px-8
                   border-b border-cave-700 last:border-0
                   transition-colors duration-200"
            @click="isMobileOpen = false"
          >
            {{ item.label }}
          </router-link>
        </nav>

        <!-- Auth mobile -->
        <div class="flex gap-6 mt-10">
          <router-link
            to="/login"
            class="text-cave-400 hover:text-gold-400 text-[0.8rem] no-underline
                   tracking-widest uppercase transition-colors duration-200"
            @click="isMobileOpen = false"
          >
            Connexion
          </router-link>
          <router-link
            to="/register"
            class="bg-gold-400 hover:bg-gold-500 text-cave-800 text-[0.8rem]
                   tracking-widest uppercase px-5 py-2 rounded no-underline
                   transition-colors duration-200 font-medium"
            @click="isMobileOpen = false"
          >
            S'inscrire
          </router-link>
        </div>
      </div>
    </Transition>

    <!-- Overlay fond mobile -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMobileOpen"
        class="fixed inset-0 bg-black/50 z-30 lg:hidden"
        @click="isMobileOpen = false"
      />
    </Transition>

  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import { useCartStore } from '@/stores/cart.js'

defineOptions({ name: 'AppNavbar' })

const router       = useRouter()
const authStore    = useAuthStore()
const cartStore    = useCartStore()

const isScrolled     = ref(false)
const isMobileOpen   = ref(false)
const searchOpen     = ref(false)
const searchQuery    = ref('')
const activeDropdown = ref<string | null>(null)
const searchInput    = ref<HTMLInputElement | null>(null)

const navItems = [
  {
    label: 'Vins', to: '/catalogue?categorie=vins',
    children: [
      { label: 'Vins Rouges',  to: '/catalogue?type=rouge',     icon: '🍷', desc: 'Bordeaux, Bourgogne, Rhône…' },
      { label: 'Vins Blancs',  to: '/catalogue?type=blanc',     icon: '🥂', desc: 'Chablis, Alsace, Loire…' },
      { label: 'Vins Rosés',   to: '/catalogue?type=rose',      icon: '🌹', desc: 'Provence, Bandol…' },
      { label: 'Champagnes',   to: '/catalogue?type=champagne', icon: '✨', desc: 'Moët, Ruinart, Krug…' },
    ],
  },
  {
    label: 'Spiritueux', to: '/catalogue?categorie=spiritueux',
    children: [
      { label: 'Whiskies', to: '/catalogue?type=whisky', icon: '🥃', desc: 'Single Malt, Blend, Bourbon…' },
      { label: 'Cognacs',  to: '/catalogue?type=cognac', icon: '🍶', desc: 'Hennessy, Rémy Martin…' },
      { label: 'Rhums',    to: '/catalogue?type=rhum',   icon: '🌴', desc: 'Agricole, Vieux, Arrangé…' },
      { label: 'Gins',     to: '/catalogue?type=gin',    icon: '🌿', desc: 'London Dry, Premium…' },
      { label: 'Vodkas',   to: '/catalogue?type=vodka',  icon: '❄️', desc: 'Pure, Aromatisée…' },
    ],
  },
  { label: 'Coffrets',   to: '/coffrets' },
  { label: 'Nouveautés', to: '/catalogue?sort=nouveau' },
  { label: 'Promos',     to: '/catalogue?sort=promo' },
  { label: 'Blog',       to: '/blog' },
]

function toggleSearch() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) nextTick(() => searchInput.value?.focus())
}
function handleSearch() {
  if (!searchQuery.value.trim()) return
  router.push({ path: '/catalogue', query: { q: searchQuery.value.trim() } })
  searchOpen.value  = false
  searchQuery.value = ''
}
async function handleLogout() {
  await authStore.logout()
  router.push('/')
}
const onScroll = () => { isScrolled.value = window.scrollY > 60 }
onMounted(()  => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>