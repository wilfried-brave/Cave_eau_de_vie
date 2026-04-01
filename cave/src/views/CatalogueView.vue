<template>
  <div class="bg-cave-50 font-sans min-h-screen">

    <!-- ══════════════════════════════════════════════════════
         HERO CATALOGUE — compact avec breadcrumb
    ══════════════════════════════════════════════════════ -->
    <section class="relative bg-cave-800 py-14 px-8 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1400&q=60&auto=format&fit=crop"
        alt="Notre cave"
        class="absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-cave-900/80 to-transparent" />
      <div class="relative z-10 max-w-screen-xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-cave-400 text-xs tracking-widest uppercase mb-5">
          <router-link to="/" class="hover:text-gold-400 transition-colors no-underline">Accueil</router-link>
          <span class="opacity-40">/</span>
          <span class="text-gold-400">{{ breadcrumbLabel }}</span>
        </nav>
        <h1 class="font-serif text-white text-4xl lg:text-5xl font-bold mb-3">
          {{ pageTitle }}
        </h1>
        <p class="text-cave-300 text-sm">
          <span class="text-gold-400 font-semibold">{{ filteredProducts.length }}</span>
          référence{{ filteredProducts.length > 1 ? 's' : '' }} trouvée{{ filteredProducts.length > 1 ? 's' : '' }}
        </p>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         CORPS PRINCIPAL — sidebar + grille
    ══════════════════════════════════════════════════════ -->
    <div class="max-w-screen-xl mx-auto px-8 py-10">
      <div class="flex gap-8 items-start">

        <!-- ── SIDEBAR FILTRES (desktop) ────────────────── -->
        <aside class="hidden lg:block w-64 shrink-0 sticky top-24">

          <!-- Recherche -->
          <div class="mb-6">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Rechercher…"
                class="w-full bg-white border border-cave-100 hover:border-gold-400/40
                       focus:border-gold-400 rounded-lg text-cave-700 text-sm
                       px-4 py-2.5 pl-9 outline-none transition-colors duration-200
                       placeholder:text-cave-400"
              />
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-cave-400 shrink-0"
                   width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
          </div>

          <!-- Bloc filtre générique -->
          <div
            v-for="bloc in filterBlocs"
            :key="bloc.key"
            class="mb-5 bg-white border border-cave-100 rounded-xl overflow-hidden"
          >
            <button
              class="w-full flex items-center justify-between px-4 py-3 text-cave-700
                     text-sm font-semibold tracking-widest uppercase cursor-pointer
                     bg-transparent border-none hover:bg-cave-50 transition-colors duration-150"
              @click="bloc.open = !bloc.open"
            >
              {{ bloc.label }}
              <svg
                width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                class="transition-transform duration-200"
                :class="bloc.open ? 'rotate-180' : ''"
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

            <Transition
              enter-active-class="transition-all duration-200 ease-out"
              enter-from-class="opacity-0 max-h-0"
              enter-to-class="opacity-100 max-h-96"
              leave-active-class="transition-all duration-150 ease-in"
              leave-from-class="opacity-100 max-h-96"
              leave-to-class="opacity-0 max-h-0"
            >
              <div v-if="bloc.open" class="overflow-hidden">
                <div class="px-4 pb-3 pt-1 flex flex-col gap-1.5">
                  <label
                    v-for="opt in bloc.options"
                    :key="opt.value"
                    class="flex items-center gap-2.5 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      :value="opt.value"
                      v-model="activeFilters[bloc.key]"
                      class="w-3.5 h-3.5 rounded border-cave-300 accent-gold-500 cursor-pointer"
                    />
                    <span class="text-cave-600 text-sm group-hover:text-cave-800
                                 transition-colors duration-150 flex-1">
                      {{ opt.label }}
                    </span>
                    <span class="text-cave-400 text-xs">{{ opt.count }}</span>
                  </label>
                </div>
              </div>
            </Transition>
          </div>

          <!-- Prix -->
          <div class="mb-5 bg-white border border-cave-100 rounded-xl p-4">
            <p class="text-cave-700 text-xs font-semibold tracking-widest uppercase mb-4">
              Prix (FCFA)
            </p>
            <div class="flex items-center gap-2 mb-3">
              <input
                v-model.number="priceRange[0]"
                type="number"
                placeholder="Min"
                class="w-full border border-cave-100 rounded px-2 py-1.5 text-cave-700
                       text-xs outline-none focus:border-gold-400 transition-colors"
              />
              <span class="text-cave-400 text-xs shrink-0">—</span>
              <input
                v-model.number="priceRange[1]"
                type="number"
                placeholder="Max"
                class="w-full border border-cave-100 rounded px-2 py-1.5 text-cave-700
                       text-xs outline-none focus:border-gold-400 transition-colors"
              />
            </div>
            <!-- Raccourcis prix -->
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="preset in pricePresets"
                :key="preset.label"
                @click="priceRange = [preset.min, preset.max]"
                class="text-[0.65rem] border border-cave-100 hover:border-gold-400/50
                       text-cave-500 hover:text-gold-600 rounded px-2 py-0.5
                       bg-transparent cursor-pointer transition-colors duration-150"
              >
                {{ preset.label }}
              </button>
            </div>
          </div>

          <!-- Reset filtres -->
          <button
            v-if="hasActiveFilters"
            @click="resetFilters"
            class="w-full text-center text-xs tracking-widest uppercase text-wine
                   hover:text-red-600 transition-colors duration-150 bg-transparent
                   border-none cursor-pointer py-2"
          >
            ✕ Effacer tous les filtres
          </button>
        </aside>

        <!-- ── GRILLE PRINCIPALE ─────────────────────────── -->
        <div class="flex-1 min-w-0">

          <!-- Barre d'outils -->
          <div class="flex items-center justify-between gap-4 mb-6 flex-wrap">

            <!-- Tags filtres actifs -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in activeTags"
                :key="tag.key + tag.value"
                class="inline-flex items-center gap-1.5 bg-gold-400/10 border border-gold-400/30
                       text-gold-700 text-xs px-3 py-1 rounded-full"
              >
                {{ tag.label }}
                <button
                  @click="removeTag(tag)"
                  class="text-gold-600 hover:text-gold-800 bg-transparent border-none
                         cursor-pointer leading-none p-0 text-sm"
                >✕</button>
              </span>
            </div>

            <!-- Tri + vue -->
            <div class="flex items-center gap-3 ml-auto">
              <select
                v-model="sortBy"
                class="border border-cave-100 bg-white text-cave-700 text-xs
                       tracking-widest uppercase rounded-lg px-3 py-2 outline-none
                       focus:border-gold-400 cursor-pointer transition-colors"
              >
                <option v-for="s in sortOptions" :key="s.value" :value="s.value">
                  {{ s.label }}
                </option>
              </select>

              <!-- Vue grille/liste -->
              <div class="flex border border-cave-100 rounded-lg overflow-hidden">
                <button
                  v-for="v in ['grid', 'list']"
                  :key="v"
                  @click="viewMode = v as 'grid' | 'list'"
                  class="px-3 py-2 transition-colors duration-150 border-none cursor-pointer"
                  :class="viewMode === v
                    ? 'bg-cave-800 text-white'
                    : 'bg-white text-cave-400 hover:text-cave-700'"
                >
                  <!-- Grille icon -->
                  <svg v-if="v === 'grid'" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                    <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
                  </svg>
                  <!-- Liste icon -->
                  <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
                    <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
                    <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Filtre mobile (bouton) -->
          <div class="lg:hidden mb-4">
            <button
              @click="mobileFiltersOpen = !mobileFiltersOpen"
              class="flex items-center gap-2 border border-cave-200 bg-white text-cave-700
                     text-xs tracking-widest uppercase rounded-lg px-4 py-2.5 cursor-pointer
                     hover:border-gold-400 transition-colors duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/>
                <line x1="11" y1="18" x2="13" y2="18"/>
              </svg>
              Filtres
              <span v-if="activeTags.length" class="bg-gold-400 text-cave-800 text-[0.6rem] font-bold
                                                     rounded-full px-1.5 py-0.5">
                {{ activeTags.length }}
              </span>
            </button>
          </div>

          <!-- État vide -->
          <div v-if="paginatedProducts.length === 0"
               class="text-center py-24">
            <p class="text-5xl mb-4">🍷</p>
            <p class="font-serif text-cave-600 text-xl mb-2">Aucun résultat</p>
            <p class="text-cave-400 text-sm mb-6">Essayez d'élargir vos critères de recherche.</p>
            <button @click="resetFilters"
                    class="bg-gold-400 text-cave-800 text-xs font-bold tracking-widest uppercase
                           px-6 py-3 rounded border-none cursor-pointer hover:bg-gold-300 transition-colors">
              Voir tous les produits
            </button>
          </div>

          <!-- ── VUE GRILLE ──── -->
          <div
            v-else-if="viewMode === 'grid'"
            class="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
          >
            <div
              v-for="product in paginatedProducts"
              :key="product.id"
              class="group bg-white border border-cave-100 hover:border-gold-400/40
                     rounded-xl overflow-hidden cursor-pointer transition-all duration-300
                     hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
              @click="goToProduct(product.id)"
            >
              <!-- Image -->
              <div class="relative overflow-hidden" style="height:200px">
                <img :src="product.image" :alt="product.name"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <!-- Badge -->
                <span v-if="product.badge"
                      class="absolute top-3 left-3 text-white text-[0.6rem] font-bold
                             tracking-widest uppercase px-2.5 py-1 rounded"
                      :class="product.badge === 'Nouveau' ? 'bg-cave-700' : 'bg-wine'">
                  {{ product.badge }}
                </span>
                <!-- Favori -->
                <button
                  @click.stop="toggleFavorite(product.id)"
                  class="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/80
                         border border-cave-100 flex items-center justify-center
                         opacity-0 group-hover:opacity-100 transition-all duration-200
                         hover:bg-white hover:border-gold-400 cursor-pointer"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                       :stroke="favorites.includes(product.id) ? '#C9A96E' : '#7A6355'"
                       stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                          :fill="favorites.includes(product.id) ? '#C9A96E' : 'none'"/>
                  </svg>
                </button>
              </div>

              <!-- Infos -->
              <div class="p-4">
                <p class="text-cave-400 text-[0.6rem] tracking-widest uppercase mb-1">{{ product.region }}</p>
                <h3 class="font-serif text-cave-800 text-[0.92rem] font-semibold leading-snug mb-1
                           group-hover:text-gold-600 transition-colors duration-200 line-clamp-2">
                  {{ product.name }}
                </h3>
                <p class="text-cave-400 text-xs mb-3">{{ product.detail }}</p>

                <!-- Stars -->
                <div class="flex items-center gap-0.5 mb-3">
                  <span v-for="s in 5" :key="s" class="text-xs"
                        :class="s <= product.stars ? 'text-gold-400' : 'text-cave-200'">★</span>
                  <span class="text-cave-400 text-[0.62rem] ml-1">({{ product.reviews }})</span>
                </div>

                <div class="flex items-center justify-between">
                  <div>
                    <span v-if="product.oldPrice" class="text-cave-400 text-xs line-through mr-1">
                      {{ formatPrice(product.oldPrice) }}
                    </span>
                    <span class="text-cave-800 font-bold text-sm">{{ formatPrice(product.price) }}</span>
                    <span class="text-cave-400 text-xs ml-1">FCFA</span>
                  </div>
                  <button
                    @click.stop="addToCart(product)"
                    class="bg-cave-800 hover:bg-gold-400 text-white hover:text-cave-800
                           text-[0.62rem] font-bold tracking-widest uppercase px-3 py-1.5
                           rounded border-none cursor-pointer transition-all duration-200
                           flex items-center gap-1"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    Panier
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- ── VUE LISTE ──── -->
          <div v-else class="flex flex-col gap-3">
            <div
              v-for="product in paginatedProducts"
              :key="product.id"
              class="group bg-white border border-cave-100 hover:border-gold-400/40
                     rounded-xl overflow-hidden cursor-pointer transition-all duration-200
                     hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex"
              @click="goToProduct(product.id)"
            >
              <!-- Image -->
              <div class="w-32 shrink-0 overflow-hidden">
                <img :src="product.image" :alt="product.name"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <!-- Infos -->
              <div class="flex-1 p-4 flex items-center gap-4">
                <div class="flex-1 min-w-0">
                  <p class="text-cave-400 text-[0.6rem] tracking-widest uppercase mb-1">{{ product.region }}</p>
                  <h3 class="font-serif text-cave-800 font-semibold leading-snug
                             group-hover:text-gold-600 transition-colors duration-200 truncate">
                    {{ product.name }}
                  </h3>
                  <p class="text-cave-400 text-xs mt-0.5">{{ product.detail }}</p>
                  <div class="flex items-center gap-0.5 mt-2">
                    <span v-for="s in 5" :key="s" class="text-xs"
                          :class="s <= product.stars ? 'text-gold-400' : 'text-cave-200'">★</span>
                    <span class="text-cave-400 text-[0.62rem] ml-1">({{ product.reviews }})</span>
                  </div>
                </div>
                <div class="shrink-0 text-right">
                  <div class="mb-2">
                    <span v-if="product.oldPrice" class="text-cave-400 text-xs line-through block">
                      {{ formatPrice(product.oldPrice) }} FCFA
                    </span>
                    <span class="text-cave-800 font-bold text-lg">{{ formatPrice(product.price) }}</span>
                    <span class="text-cave-400 text-xs ml-1">FCFA</span>
                  </div>
                  <button
                    @click.stop="addToCart(product)"
                    class="bg-gold-400 hover:bg-gold-300 text-cave-800 text-[0.62rem]
                           font-bold tracking-widest uppercase px-4 py-2 rounded
                           border-none cursor-pointer transition-colors duration-200"
                  >
                    + Panier
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- ── PAGINATION ──── -->
          <div v-if="totalPages > 1"
               class="flex items-center justify-center gap-2 mt-10">
            <button
              @click="currentPage > 1 && currentPage--"
              :disabled="currentPage === 1"
              class="w-9 h-9 flex items-center justify-center rounded-lg border
                     transition-all duration-150 cursor-pointer"
              :class="currentPage === 1
                ? 'border-cave-100 text-cave-300 bg-white cursor-not-allowed'
                : 'border-cave-200 text-cave-600 bg-white hover:border-gold-400 hover:text-gold-600'"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>

            <button
              v-for="p in pageNumbers"
              :key="p"
              @click="typeof p === 'number' && (currentPage = p)"
              class="w-9 h-9 flex items-center justify-center rounded-lg border text-sm
                     transition-all duration-150 cursor-pointer"
              :class="p === currentPage
                ? 'bg-cave-800 border-cave-800 text-white font-bold'
                : p === '…'
                  ? 'border-transparent text-cave-400 cursor-default bg-transparent'
                  : 'border-cave-200 text-cave-600 bg-white hover:border-gold-400 hover:text-gold-600'"
            >
              {{ p }}
            </button>

            <button
              @click="currentPage < totalPages && currentPage++"
              :disabled="currentPage === totalPages"
              class="w-9 h-9 flex items-center justify-center rounded-lg border
                     transition-all duration-150 cursor-pointer"
              :class="currentPage === totalPages
                ? 'border-cave-100 text-cave-300 bg-white cursor-not-allowed'
                : 'border-cave-200 text-cave-600 bg-white hover:border-gold-400 hover:text-gold-600'"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>

        </div>
      </div>
    </div>

    <!-- Toast -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div v-if="showToast"
           class="fixed bottom-6 right-6 z-50 bg-cave-800 border border-gold-400/40
                  text-white text-sm px-5 py-3 rounded-xl shadow-xl flex items-center gap-3">
        <span class="text-gold-400">✓</span> Ajouté au panier !
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

// 🔌 Remplacer par : import { productService } from '@/services/api'

defineOptions({ name: 'CatalogueView' })

const route     = useRoute()
const router    = useRouter()
const cartStore = useCartStore()

// ── État ─────────────────────────────────────────────────────
const searchQuery      = ref((route.query.q as string) || '')
const sortBy           = ref((route.query.sort as string) || 'popular')
const viewMode         = ref<'grid' | 'list'>('grid')
const currentPage      = ref(1)
const showToast        = ref(false)
const mobileFiltersOpen = ref(false)
const favorites        = ref<number[]>([])
const priceRange       = ref<[number, number]>([0, 500000])

const activeFilters = reactive<Record<string, string[]>>({
  type:    (route.query.type  ? [route.query.type  as string] : []),
  pays:    [],
  millesime: [],
})

// ── Filtres config ────────────────────────────────────────────
const filterBlocs = reactive([
  {
    key: 'type', label: 'Type', open: true,
    options: [
      { value: 'rouge',     label: 'Vins Rouges',  count: 142 },
      { value: 'blanc',     label: 'Vins Blancs',  count: 98 },
      { value: 'rose',      label: 'Vins Rosés',   count: 34 },
      { value: 'champagne', label: 'Champagnes',   count: 48 },
      { value: 'whisky',    label: 'Whiskies',     count: 87 },
      { value: 'cognac',    label: 'Cognacs',      count: 35 },
      { value: 'rhum',      label: 'Rhums',        count: 28 },
      { value: 'gin',       label: 'Gins',         count: 22 },
    ],
  },
  {
    key: 'pays', label: 'Pays d\'origine', open: false,
    options: [
      { value: 'france',   label: 'France',      count: 218 },
      { value: 'ecosse',   label: 'Écosse',      count: 64 },
      { value: 'italie',   label: 'Italie',      count: 42 },
      { value: 'espagne',  label: 'Espagne',      count: 31 },
      { value: 'usa',      label: 'États-Unis',  count: 18 },
      { value: 'martinique', label: 'Martinique', count: 15 },
    ],
  },
  {
    key: 'millesime', label: 'Millésime', open: false,
    options: [
      { value: '2022', label: '2022', count: 45 },
      { value: '2021', label: '2021', count: 68 },
      { value: '2020', label: '2020', count: 72 },
      { value: '2019', label: '2019', count: 58 },
      { value: '2018', label: '2018', count: 43 },
      { value: 'avant', label: 'Avant 2018', count: 38 },
    ],
  },
])

const sortOptions = [
  { value: 'popular',   label: 'Popularité' },
  { value: 'nouveau',   label: 'Nouveautés' },
  { value: 'prix_asc',  label: 'Prix croissant' },
  { value: 'prix_desc', label: 'Prix décroissant' },
  { value: 'notes',     label: 'Meilleures notes' },
]

const pricePresets = [
  { label: '< 20 000', min: 0,      max: 20000  },
  { label: '20-50K',   min: 20000,  max: 50000  },
  { label: '50-100K',  min: 50000,  max: 100000 },
  { label: '> 100K',   min: 100000, max: 500000 },
]

// ── Computed labels ───────────────────────────────────────────
const typeLabels: Record<string, string> = {
  rouge: 'Vins Rouges', blanc: 'Vins Blancs', rose: 'Vins Rosés',
  champagne: 'Champagnes', whisky: 'Whiskies', cognac: 'Cognacs',
  rhum: 'Rhums', gin: 'Gins', vodka: 'Vodkas',
}

const pageTitle = computed(() => {
  if (searchQuery.value) return `Résultats pour "${searchQuery.value}"`
  if (activeFilters.type?.length === 1) return typeLabels[activeFilters.type[0]!] || 'Notre Cave'
  return 'Notre Cave'
})
const breadcrumbLabel = computed(() => pageTitle.value)

// ── Filtres actifs (tags affichés) ────────────────────────────
const activeTags = computed(() => {
  const tags: { key: string; value: string; label: string }[] = []
  filterBlocs.forEach(bloc => {
    activeFilters[bloc.key]?.forEach(v => {
      const opt = bloc.options.find(o => o.value === v)
      if (opt) tags.push({ key: bloc.key, value: v, label: opt.label })
    })
  })
  return tags
})

const hasActiveFilters = computed(() =>
  activeTags.value.length > 0 ||
  searchQuery.value !== '' ||
  priceRange.value[0] > 0 ||
  priceRange.value[1] < 500000
)

function removeTag(tag: { key: string; value: string }) {
  const idx = activeFilters[tag.key]?.indexOf(tag.value)
  if (idx !== undefined && idx > -1) activeFilters[tag.key]?.splice(idx, 1)
}

function resetFilters() {
  Object.keys(activeFilters).forEach(k => { activeFilters[k] = [] })
  searchQuery.value = ''
  priceRange.value  = [0, 500000]
  currentPage.value = 1
}

// ── Données Mock ──────────────────────────────────────────────
// 🔌 Remplacer par : const { data } = await productService.getAll(params)
const allProducts = [
  { id: 1,  name: 'Château Margaux Premier Cru',      region: 'Bordeaux · France',   detail: 'Millésime 2018 · 75cl', type: 'rouge',     pays: 'france',    price: 85000, oldPrice: 95000, stars: 5, reviews: 24, badge: 'Promo',   image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=70&auto=format&fit=crop' },
  { id: 2,  name: 'Glenfiddich 18 ans Single Malt',   region: 'Speyside · Écosse',   detail: '70cl · 40% vol.',       type: 'whisky',    pays: 'ecosse',    price: 62000, oldPrice: null,  stars: 5, reviews: 18, badge: 'Nouveau', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
  { id: 3,  name: 'Moët & Chandon Impérial Brut',     region: 'Champagne · France',  detail: '75cl · Brut NV',        type: 'champagne', pays: 'france',    price: 38000, oldPrice: null,  stars: 4, reviews: 31, badge: null,      image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=70&auto=format&fit=crop' },
  { id: 4,  name: 'Hennessy VS Cognac',               region: 'Cognac · France',     detail: '70cl · 40% vol.',       type: 'cognac',    pays: 'france',    price: 28000, oldPrice: 32000, stars: 4, reviews: 42, badge: 'Promo',   image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=70&auto=format&fit=crop' },
  { id: 5,  name: 'Pouilly-Fumé Dagueneau',           region: 'Loire · France',      detail: 'Millésime 2020',        type: 'blanc',     pays: 'france',    price: 45000, oldPrice: null,  stars: 5, reviews: 12, badge: 'Nouveau', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70&auto=format&fit=crop' },
  { id: 6,  name: 'Dom Pérignon Vintage 2013',        region: 'Champagne · France',  detail: '75cl · Brut',           type: 'champagne', pays: 'france',    price: 145000,oldPrice: null,  stars: 5, reviews: 8,  badge: null,      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=70&auto=format&fit=crop' },
  { id: 7,  name: 'Macallan 12 ans Sherry Oak',       region: 'Speyside · Écosse',   detail: '70cl · 43% vol.',       type: 'whisky',    pays: 'ecosse',    price: 55000, oldPrice: null,  stars: 5, reviews: 29, badge: null,      image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
  { id: 8,  name: 'Côte de Nuits Pinot Noir',         region: 'Bourgogne · France',  detail: 'Millésime 2019',        type: 'rouge',     pays: 'france',    price: 68000, oldPrice: null,  stars: 4, reviews: 15, badge: null,      image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=70&auto=format&fit=crop' },
  { id: 9,  name: 'Rhum Clément XO',                  region: 'Martinique',          detail: '70cl · 42% vol.',       type: 'rhum',      pays: 'martinique',price: 48000, oldPrice: null,  stars: 5, reviews: 19, badge: 'Nouveau', image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=70&auto=format&fit=crop' },
  { id: 10, name: 'Hendrick\'s Gin Original',         region: 'Girvan · Écosse',     detail: '70cl · 41.4% vol.',     type: 'gin',       pays: 'ecosse',    price: 28000, oldPrice: null,  stars: 4, reviews: 22, badge: null,      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70&auto=format&fit=crop' },
  { id: 11, name: 'Ruinart Blanc de Blancs',          region: 'Champagne · France',  detail: '75cl · Brut',           type: 'champagne', pays: 'france',    price: 52000, oldPrice: null,  stars: 5, reviews: 17, badge: null,      image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=70&auto=format&fit=crop' },
  { id: 12, name: 'Sancerre Rouge Henri Bourgeois',   region: 'Loire · France',      detail: 'Millésime 2021',        type: 'rouge',     pays: 'france',    price: 32000, oldPrice: null,  stars: 4, reviews: 9,  badge: null,      image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=70&auto=format&fit=crop' },
  { id: 13, name: 'Rémy Martin VSOP',                 region: 'Cognac · France',     detail: '70cl · 40% vol.',       type: 'cognac',    pays: 'france',    price: 35000, oldPrice: 40000, stars: 4, reviews: 33, badge: 'Promo',   image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=70&auto=format&fit=crop' },
  { id: 14, name: 'Johnnie Walker Blue Label',        region: 'Écosse',              detail: '70cl · 40% vol.',       type: 'whisky',    pays: 'ecosse',    price: 95000, oldPrice: null,  stars: 5, reviews: 45, badge: null,      image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
  { id: 15, name: 'Barolo DOCG Giacomo Conterno',     region: 'Piémont · Italie',    detail: 'Millésime 2017',        type: 'rouge',     pays: 'italie',    price: 78000, oldPrice: null,  stars: 5, reviews: 11, badge: 'Nouveau', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=70&auto=format&fit=crop' },
  { id: 16, name: 'Puligny-Montrachet 1er Cru',       region: 'Bourgogne · France',  detail: 'Millésime 2020',        type: 'blanc',     pays: 'france',    price: 92000, oldPrice: null,  stars: 5, reviews: 7,  badge: null,      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70&auto=format&fit=crop' },
]

const ITEMS_PER_PAGE = 12

// ── Filtrages et tri ──────────────────────────────────────────
const filteredProducts = computed(() => {
  let result = [...allProducts]

  // Recherche texte
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q)
    )
  }
  // Filtres checkbox
  if (activeFilters.type?.length)
    result = result.filter(p => activeFilters.type!.includes(p.type))
  if (activeFilters.pays?.length)
    result = result.filter(p => activeFilters.pays!.includes(p.pays))

  // Prix
  result = result.filter(p =>
    p.price >= priceRange.value[0] && p.price <= priceRange.value[1]
  )

  // Tri
  switch (sortBy.value) {
    case 'prix_asc':  result.sort((a, b) => a.price - b.price); break
    case 'prix_desc': result.sort((a, b) => b.price - a.price); break
    case 'notes':     result.sort((a, b) => b.stars - a.stars); break
    case 'nouveau':   result = result.filter(p => p.badge === 'Nouveau').concat(result.filter(p => p.badge !== 'Nouveau')); break
    default:          result.sort((a, b) => b.reviews - a.reviews)
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / ITEMS_PER_PAGE))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * ITEMS_PER_PAGE
  return filteredProducts.value.slice(start, start + ITEMS_PER_PAGE)
})

const pageNumbers = computed(() => {
  const pages: (number | string)[] = []
  const total = totalPages.value
  const current = currentPage.value
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    if (current > 3) pages.push('…')
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i)
    if (current < total - 2) pages.push('…')
    pages.push(total)
  }
  return pages
})

// Reset page à chaque changement de filtres
watch([filteredProducts], () => { currentPage.value = 1 })

// ── Actions ───────────────────────────────────────────────────
function goToProduct(id: number) {
  router.push(`/produit/${id}`)
}
function addToCart(product: { id: number; name: string; price: number; image: string }) {
  cartStore.addItem(product)
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}
function toggleFavorite(id: number) {
  const idx = favorites.value.indexOf(id)
  if (idx > -1) favorites.value.splice(idx, 1)
  else favorites.value.push(id)
  // 🔌 userService.addFavorite(id)
}
function formatPrice(n: number) {
  return new Intl.NumberFormat('fr-CM').format(n)
}
</script>