<template>
  <div class="bg-cave-50 font-sans min-h-screen">

    <!-- ══════════════════════════════════════════════════════
         HEADER
    ══════════════════════════════════════════════════════ -->
    <div class="bg-white border-b border-cave-100 px-8 py-5">
      <div class="max-w-screen-xl mx-auto">
        <nav class="flex items-center gap-2 text-cave-400 text-xs tracking-widest uppercase mb-3">
          <router-link to="/" class="hover:text-gold-400 transition-colors no-underline">Accueil</router-link>
          <span class="opacity-30">/</span>
          <router-link to="/account" class="hover:text-gold-400 transition-colors no-underline">Mon Compte</router-link>
          <span class="opacity-30">/</span>
          <span class="text-cave-600">Mes Favoris</span>
        </nav>
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 class="font-serif text-cave-800 text-2xl font-bold flex items-center gap-3">
              Mes Favoris
              <span class="text-base font-normal text-cave-400">
                ({{ favorites.length }})
              </span>
            </h1>
          </div>
          <div class="flex gap-3">
            <!-- Tout ajouter au panier -->
            <button
              v-if="favorites.length > 0"
              @click="addAllToCart"
              class="flex items-center gap-2 bg-cave-800 hover:bg-gold-400
                     text-white hover:text-cave-800 font-bold text-xs tracking-widest
                     uppercase px-5 py-2.5 rounded-lg border-none cursor-pointer
                     transition-all duration-200"
            >
              🛒 Tout ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-screen-xl mx-auto px-8 py-8">

      <!-- ── État vide ──────────────────────────────────── -->
      <div v-if="favorites.length === 0" class="text-center py-24">
        <div class="w-20 h-20 rounded-full bg-cave-100 flex items-center justify-center
                    mx-auto mb-6 text-4xl">
          ❤️
        </div>
        <h2 class="font-serif text-cave-700 text-2xl font-bold mb-3">
          Votre liste est vide
        </h2>
        <p class="text-cave-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
          Parcourez notre catalogue et cliquez sur le cœur pour sauvegarder
          vos bouteilles préférées ici.
        </p>
        <router-link
          to="/catalogue"
          class="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300
                 text-cave-800 font-bold text-sm tracking-widest uppercase
                 px-8 py-4 rounded-lg no-underline transition-colors duration-200"
        >
          Explorer le catalogue →
        </router-link>
      </div>

      <!-- ── Liste favoris ──────────────────────────────── -->
      <template v-else>

        <!-- Barre filtres/tri -->
        <div class="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div class="flex gap-2 flex-wrap">
            <button
              v-for="f in typeFilters"
              :key="f.key"
              @click="activeType = f.key"
              class="px-4 py-1.5 rounded-full text-xs tracking-widest uppercase
                     font-medium border transition-all duration-200 cursor-pointer"
              :class="activeType === f.key
                ? 'bg-cave-800 text-white border-cave-800'
                : 'border-cave-200 text-cave-500 bg-white hover:border-gold-400/50'"
            >
              {{ f.label }}
            </button>
          </div>

          <div class="flex items-center gap-3 ml-auto">
            <select
              v-model="sortBy"
              class="border border-cave-100 bg-white text-cave-700 text-xs
                     tracking-widest uppercase rounded-lg px-3 py-2 outline-none
                     focus:border-gold-400 cursor-pointer transition-colors"
            >
              <option value="date">Plus récents</option>
              <option value="prix_asc">Prix croissant</option>
              <option value="prix_desc">Prix décroissant</option>
              <option value="nom">Alphabétique</option>
            </select>
          </div>
        </div>

        <!-- Grille produits favoris -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          <div
            v-for="product in sortedFavorites"
            :key="product.id"
            class="group bg-white border border-cave-100 hover:border-gold-400/40
                   rounded-xl overflow-hidden transition-all duration-300
                   hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
          >
            <!-- Image -->
            <div class="relative overflow-hidden" style="height:190px">
              <img
                :src="product.image"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105
                       transition-transform duration-500 cursor-pointer"
                @click="goToProduct(product.id)"
              />
              <!-- Bouton retirer favoris -->
              <button
                @click="removeFavorite(product.id)"
                class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white border
                       border-cave-100 flex items-center justify-center cursor-pointer
                       hover:border-red-300 hover:bg-red-50 transition-all duration-200
                       group/fav"
                title="Retirer des favoris"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#C9A96E"
                     stroke="#C9A96E" stroke-width="1.5"
                     class="group-hover/fav:fill-red-400 group-hover/fav:stroke-red-400 transition-colors">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>

              <!-- Badge -->
              <span v-if="product.badge"
                    class="absolute top-3 left-3 text-white text-[0.6rem] font-bold
                           tracking-widest uppercase px-2.5 py-1 rounded"
                    :class="product.badge === 'Promo' ? 'bg-wine' : 'bg-cave-700'">
                {{ product.badge }}
              </span>
            </div>

            <!-- Infos -->
            <div class="p-4">
              <p class="text-cave-400 text-[0.6rem] tracking-widest uppercase mb-1">
                {{ product.region }}
              </p>
              <h3
                class="font-serif text-cave-800 text-sm font-semibold leading-snug mb-1
                       hover:text-gold-600 transition-colors cursor-pointer line-clamp-2"
                @click="goToProduct(product.id)"
              >
                {{ product.name }}
              </h3>
              <p class="text-cave-400 text-xs mb-3">{{ product.detail }}</p>

              <!-- Stars -->
              <div class="flex items-center gap-0.5 mb-3">
                <span v-for="s in 5" :key="s" class="text-xs"
                      :class="s <= product.stars ? 'text-gold-400' : 'text-cave-200'">★</span>
                <span class="text-cave-400 text-[0.62rem] ml-1">({{ product.reviews }})</span>
              </div>

              <!-- Prix + actions -->
              <div class="flex items-center justify-between">
                <div>
                  <span v-if="product.oldPrice"
                        class="text-cave-400 text-xs line-through mr-1">
                    {{ formatPrice(product.oldPrice) }}
                  </span>
                  <span class="text-cave-800 font-bold text-sm">{{ formatPrice(product.price) }}</span>
                  <span class="text-cave-400 text-xs ml-0.5">FCFA</span>
                </div>
                <button
                  @click="addToCart(product)"
                  class="bg-cave-800 hover:bg-gold-400 text-white hover:text-cave-800
                         text-[0.6rem] font-bold tracking-widest uppercase px-3 py-1.5
                         rounded border-none cursor-pointer transition-all duration-200
                         flex items-center gap-1"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Panier
                </button>
              </div>

              <!-- Date ajout -->
              <p class="text-cave-300 text-[0.6rem] mt-2 border-t border-cave-50 pt-2">
                Ajouté le {{ product.savedAt }}
              </p>
            </div>
          </div>
        </div>

        <!-- Suggestions -->
        <div class="mt-14">
          <div class="flex items-end justify-between mb-6">
            <div>
              <p class="text-gold-600 text-xs tracking-[0.2em] uppercase mb-1">
                Dans le même esprit
              </p>
              <h2 class="font-serif text-cave-800 text-2xl font-bold">
                Vous pourriez aussi aimer
              </h2>
            </div>
            <router-link to="/catalogue" class="text-gold-600 text-sm no-underline hover:text-gold-500 transition-colors">
              Voir tout →
            </router-link>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="s in suggestions"
              :key="s.id"
              class="group bg-white border border-cave-100 hover:border-gold-400/40
                     rounded-xl overflow-hidden cursor-pointer transition-all duration-300
                     hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              @click="goToProduct(s.id)"
            >
              <div class="h-36 overflow-hidden">
                <img :src="s.image" :alt="s.name"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div class="p-3">
                <p class="text-cave-400 text-[0.6rem] tracking-widest uppercase">{{ s.region }}</p>
                <h4 class="font-serif text-cave-700 text-sm font-semibold leading-snug mt-0.5
                           group-hover:text-gold-600 transition-colors line-clamp-2">
                  {{ s.name }}
                </h4>
                <div class="flex items-center justify-between mt-2">
                  <p class="text-cave-800 font-bold text-sm">
                    {{ formatPrice(s.price) }} <span class="text-cave-400 font-normal text-xs">FCFA</span>
                  </p>
                  <button
                    @click.stop="addFavorite(s)"
                    class="text-cave-300 hover:text-gold-400 bg-transparent border-none
                           cursor-pointer text-base transition-colors leading-none"
                  >♡</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </template>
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
        <span class="text-gold-400">✓</span> {{ toastMsg }}
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
// 🔌 import { userService } from '@/services/api'

defineOptions({ name: 'FavorisView' })

const router    = useRouter()
const cartStore = useCartStore()

const activeType = ref('tous')
const sortBy     = ref('date')
const showToast  = ref(false)
const toastMsg   = ref('')

function toast(msg: string) {
  toastMsg.value  = msg
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}

const typeFilters = [
  { key: 'tous',      label: 'Tous'        },
  { key: 'vins',      label: 'Vins'        },
  { key: 'spiritueux', label: 'Spiritueux' },
  { key: 'champagne', label: 'Champagnes'  },
]

// 🟡 MOCK — remplacer par : const { data } = await userService.getFavorites()
const favorites = ref([
  { id: 1, name: 'Château Margaux Premier Cru', region: 'Bordeaux · France', detail: '2018 · 75cl', type: 'vins', price: 85000, oldPrice: 95000, stars: 5, reviews: 24, badge: 'Promo', savedAt: '15 Jan 2025', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=70&auto=format&fit=crop' },
  { id: 2, name: 'Glenfiddich 18 ans Single Malt', region: 'Speyside · Écosse', detail: '70cl · 40%', type: 'spiritueux', price: 62000, oldPrice: null, stars: 5, reviews: 18, badge: 'Nouveau', savedAt: '18 Jan 2025', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
  { id: 3, name: 'Dom Pérignon Vintage 2013', region: 'Champagne · France', detail: '75cl · Brut', type: 'champagne', price: 145000, oldPrice: null, stars: 5, reviews: 8, badge: null, savedAt: '20 Jan 2025', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=70&auto=format&fit=crop' },
  { id: 7, name: 'Macallan 12 ans Sherry Oak', region: 'Speyside · Écosse', detail: '70cl · 43%', type: 'spiritueux', price: 55000, oldPrice: null, stars: 5, reviews: 29, badge: null, savedAt: '22 Jan 2025', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
  { id: 11, name: 'Ruinart Blanc de Blancs', region: 'Champagne · France', detail: '75cl · Brut', type: 'champagne', price: 52000, oldPrice: null, stars: 5, reviews: 17, badge: null, savedAt: '24 Jan 2025', image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=70&auto=format&fit=crop' },
  { id: 5, name: 'Pouilly-Fumé Dagueneau', region: 'Loire · France', detail: '2020 · 75cl', type: 'vins', price: 45000, oldPrice: null, stars: 5, reviews: 12, badge: 'Nouveau', savedAt: '25 Jan 2025', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70&auto=format&fit=crop' },
])

const sortedFavorites = computed(() => {
  let result = [...favorites.value]
  if (activeType.value !== 'tous')
    result = result.filter(p => p.type === activeType.value)
  switch (sortBy.value) {
    case 'prix_asc':  result.sort((a, b) => a.price - b.price); break
    case 'prix_desc': result.sort((a, b) => b.price - a.price); break
    case 'nom':       result.sort((a, b) => a.name.localeCompare(b.name)); break
  }
  return result
})

const suggestions = [
  { id: 4,  name: 'Hennessy VS Cognac',       region: 'Cognac · France',    price: 28000, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=300&q=70&auto=format&fit=crop' },
  { id: 6,  name: 'Barolo DOCG Conterno',      region: 'Piémont · Italie',   price: 78000, image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=300&q=70&auto=format&fit=crop' },
  { id: 9,  name: 'Rhum Clément XO',           region: 'Martinique',         price: 48000, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=300&q=70&auto=format&fit=crop' },
  { id: 14, name: 'Johnnie Walker Blue Label', region: 'Écosse',             price: 95000, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=300&q=70&auto=format&fit=crop' },
]

function goToProduct(id: number) { router.push(`/produit/${id}`) }

function addToCart(product: any) {
  cartStore.addItem(product)
  toast('Ajouté au panier !')
}

function addAllToCart() {
  sortedFavorites.value.forEach(p => cartStore.addItem(p))
  toast(`${sortedFavorites.value.length} articles ajoutés au panier !`)
}

function removeFavorite(id: number) {
  const idx = favorites.value.findIndex(p => p.id === id)
  if (idx > -1) favorites.value.splice(idx, 1)
  // 🔌 await userService.removeFavorite(id)
  toast('Retiré des favoris')
}

function addFavorite(product: any) {
  if (favorites.value.find(p => p.id === product.id)) return
  favorites.value.push({ ...product, type: 'vins', stars: 4, reviews: 0, badge: null, savedAt: "Aujourd'hui", oldPrice: null })
  // 🔌 await userService.addFavorite(product.id)
  toast('Ajouté aux favoris !')
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('fr-CM').format(n)
}
</script>