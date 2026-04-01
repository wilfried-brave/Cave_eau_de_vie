<template>
  <div class="bg-cave-50 font-sans min-h-screen">

    <!-- Loader -->
    <div v-if="isLoading" class="flex items-center justify-center min-h-screen">
      <div class="flex flex-col items-center gap-4">
        <div class="w-10 h-10 border-2 border-cave-200 border-t-gold-400 rounded-full animate-spin" />
        <p class="text-cave-400 text-sm tracking-widest uppercase">Chargement…</p>
      </div>
    </div>

    <!-- Produit introuvable -->
    <div v-else-if="!product" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <p class="text-5xl mb-4">🍷</p>
        <h2 class="font-serif text-cave-800 text-2xl mb-4">Produit introuvable</h2>
        <router-link to="/catalogue" class="text-gold-600 no-underline hover:underline">
          ← Retour au catalogue
        </router-link>
      </div>
    </div>

    <!-- Contenu produit -->
    <template v-else>

      <!-- ══════════════════════════════════════════════════
           BREADCRUMB
      ══════════════════════════════════════════════════ -->
      <div class="bg-white border-b border-cave-100 px-8 py-3">
        <nav class="max-w-screen-xl mx-auto flex items-center gap-2 text-cave-400 text-xs tracking-widest uppercase">
          <router-link to="/" class="hover:text-gold-500 transition-colors no-underline">Accueil</router-link>
          <span class="opacity-30">/</span>
          <router-link to="/catalogue" class="hover:text-gold-500 transition-colors no-underline">Catalogue</router-link>
          <span class="opacity-30">/</span>
          <span class="text-cave-600 truncate max-w-[200px]">{{ product.name }}</span>
        </nav>
      </div>

      <!-- ══════════════════════════════════════════════════
           SECTION PRINCIPALE — galerie + infos
      ══════════════════════════════════════════════════ -->
      <section class="max-w-screen-xl mx-auto px-8 py-10">
        <div class="grid lg:grid-cols-2 gap-12 items-start">

          <!-- ── GALERIE ──────────────────────────────── -->
          <div class="sticky top-24">
            <!-- Image principale -->
            <div class="relative bg-white border border-cave-100 rounded-2xl overflow-hidden mb-3"
                 style="height: 480px">
              <img
                :src="product.images[activeImage]"
                :alt="product.name"
                class="w-full h-full object-cover transition-all duration-500"
              />
              <!-- Badges -->
              <div class="absolute top-4 left-4 flex flex-col gap-2">
                <span v-if="product.badge"
                      class="text-white text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded"
                      :class="product.badge === 'Nouveau' ? 'bg-cave-700' : 'bg-wine'">
                  {{ product.badge }}
                </span>
                <span v-if="product.oldPrice"
                      class="bg-emerald-600 text-white text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded">
                  -{{ Math.round((1 - product.price / product.oldPrice) * 100) }}%
                </span>
              </div>
              <!-- Favoris -->
              <button
                @click="toggleFavorite"
                class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white border
                       flex items-center justify-center cursor-pointer transition-all duration-200
                       hover:border-gold-400 hover:shadow-md"
                :class="isFavorite ? 'border-gold-400' : 'border-cave-100'"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                     :stroke="isFavorite ? '#C9A96E' : '#7A6355'" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                        :fill="isFavorite ? '#C9A96E' : 'none'"/>
                </svg>
              </button>
            </div>

            <!-- Thumbnails -->
            <div class="flex gap-2">
              <button
                v-for="(img, i) in product.images"
                :key="i"
                @click="activeImage = i as number"
                class="w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer"
                :class="i === activeImage ? 'border-gold-400' : 'border-cave-100 hover:border-cave-300'"
              >
                <img :src="img" :alt="`Vue ${(i as number) + 1}`" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>

          <!-- ── INFOS PRODUIT ────────────────────────── -->
          <div>
            <!-- Région & type -->
            <div class="flex items-center gap-3 mb-3">
              <span class="text-gold-600 text-xs tracking-[0.2em] uppercase font-medium">
                {{ product.region }}
              </span>
              <span class="w-1 h-1 rounded-full bg-cave-300" />
              <span class="text-cave-400 text-xs tracking-widest uppercase">
                {{ product.typeLabel }}
              </span>
            </div>

            <!-- Nom -->
            <h1 class="font-serif text-cave-800 text-3xl lg:text-4xl font-bold leading-tight mb-2">
              {{ product.name }}
            </h1>

            <!-- Millésime -->
            <p class="text-cave-500 text-sm mb-4">{{ product.detail }}</p>

            <!-- Notes -->
            <div class="flex items-center gap-3 mb-6">
              <div class="flex items-center gap-0.5">
                <span v-for="s in 5" :key="s" class="text-lg"
                      :class="s <= product.stars ? 'text-gold-400' : 'text-cave-200'">★</span>
              </div>
              <span class="text-cave-600 text-sm font-medium">{{ product.stars }}/5</span>
              <span class="text-cave-400 text-sm">({{ product.reviews }} avis)</span>
              <span class="text-emerald-600 text-sm flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                {{ product.stock }} en stock
              </span>
            </div>

            <!-- Prix -->
            <div class="flex items-baseline gap-3 mb-6 pb-6 border-b border-cave-100">
              <span class="font-serif text-cave-800 text-4xl font-bold">
                {{ formatPrice(product.price) }}
              </span>
              <span class="text-cave-500 text-lg">FCFA</span>
              <span v-if="product.oldPrice" class="text-cave-400 text-lg line-through">
                {{ formatPrice(product.oldPrice) }} FCFA
              </span>
              <span v-if="product.oldPrice"
                    class="bg-emerald-50 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full">
                Économisez {{ formatPrice(product.oldPrice - product.price) }} FCFA
              </span>
            </div>

            <!-- Caractéristiques rapides -->
            <div class="grid grid-cols-2 gap-3 mb-6">
              <div
                v-for="spec in product.quickSpecs"
                :key="spec.label"
                class="bg-white border border-cave-100 rounded-xl p-3"
              >
                <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1">{{ spec.label }}</p>
                <p class="text-cave-700 text-sm font-semibold">{{ spec.value }}</p>
              </div>
            </div>

            <!-- Quantité + ajout panier -->
            <div class="flex items-center gap-3 mb-4">
              <!-- Quantité -->
              <div class="flex items-center border border-cave-200 rounded-xl overflow-hidden bg-white">
                <button
                  @click="qty > 1 && qty--"
                  class="w-10 h-12 flex items-center justify-center text-cave-500
                         hover:text-cave-800 hover:bg-cave-50 transition-colors
                         border-none bg-transparent cursor-pointer text-xl"
                >−</button>
                <span class="w-10 text-center text-cave-800 font-semibold text-sm select-none">{{ qty }}</span>
                <button
                  @click="qty++"
                  class="w-10 h-12 flex items-center justify-center text-cave-500
                         hover:text-cave-800 hover:bg-cave-50 transition-colors
                         border-none bg-transparent cursor-pointer text-xl"
                >+</button>
              </div>

              <!-- Bouton panier -->
              <button
                @click="addToCart"
                class="flex-1 flex items-center justify-center gap-2 bg-cave-800
                       hover:bg-gold-400 text-white hover:text-cave-800 font-semibold
                       text-sm tracking-widest uppercase h-12 rounded-xl
                       border-none cursor-pointer transition-all duration-300
                       hover:shadow-[0_0_24px_rgba(201,169,110,0.3)]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Ajouter au panier
              </button>

              <!-- Commander direct -->
              <router-link
                to="/checkout"
                class="flex items-center justify-center gap-2 bg-gold-400
                       hover:bg-gold-300 text-cave-800 font-semibold text-sm
                       tracking-widest uppercase h-12 px-6 rounded-xl no-underline
                       transition-colors duration-200"
                @click="addToCart"
              >
                Commander
              </router-link>
            </div>

            <!-- Garanties -->
            <div class="flex flex-wrap gap-4 py-4 border-t border-cave-100">
              <div v-for="g in garanties" :key="g.label"
                   class="flex items-center gap-1.5 text-cave-500 text-xs">
                <span>{{ g.icon }}</span>
                {{ g.label }}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════
           ONGLETS — Description / Fiche / Accords / Avis
      ══════════════════════════════════════════════════ -->
      <section class="bg-white border-y border-cave-100">
        <div class="max-w-screen-xl mx-auto px-8">
          <!-- Tabs header -->
          <div class="flex gap-0 border-b border-cave-100 overflow-x-auto">
            <button
              v-for="tab in tabs"
              :key="tab.key"
              @click="activeTab = tab.key"
              class="shrink-0 px-6 py-4 text-sm font-medium tracking-widest uppercase
                     border-b-2 transition-all duration-200 bg-transparent cursor-pointer"
              :class="activeTab === tab.key
                ? 'border-gold-400 text-gold-600'
                : 'border-transparent text-cave-400 hover:text-cave-700'"
            >
              {{ tab.label }}
              <span v-if="tab.key === 'avis'"
                    class="ml-1.5 text-[0.6rem] bg-cave-100 text-cave-500 px-1.5 py-0.5 rounded-full">
                {{ product.reviews }}
              </span>
            </button>
          </div>

          <!-- Tabs content -->
          <div class="py-10">

            <!-- Description -->
            <div v-if="activeTab === 'description'" class="max-w-2xl">
              <p class="text-cave-600 text-base leading-relaxed mb-5">{{ product.description }}</p>
              <div class="bg-cave-50 border border-cave-100 rounded-2xl p-6">
                <h3 class="font-serif text-cave-800 font-semibold mb-4">Notes de dégustation</h3>
                <div class="grid md:grid-cols-3 gap-6">
                  <div v-for="note in product.tastingNotes" :key="note.label">
                    <p class="text-gold-600 text-xs tracking-widest uppercase font-semibold mb-2">
                      {{ note.label }}
                    </p>
                    <p class="text-cave-600 text-sm leading-relaxed">{{ note.text }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Fiche technique -->
            <div v-else-if="activeTab === 'fiche'">
              <div class="grid md:grid-cols-2 gap-x-16 gap-y-0 max-w-2xl">
                <div
                  v-for="spec in product.fullSpecs"
                  :key="spec.label"
                  class="flex items-start justify-between py-3 border-b border-cave-100 last:border-0"
                >
                  <span class="text-cave-400 text-sm">{{ spec.label }}</span>
                  <span class="text-cave-700 text-sm font-medium text-right max-w-[60%]">{{ spec.value }}</span>
                </div>
              </div>
            </div>

            <!-- Accords mets -->
            <div v-else-if="activeTab === 'accords'">
              <p class="text-cave-600 text-sm mb-6 max-w-xl">
                Ce {{ product.typeLabel.toLowerCase() }} s'accorde parfaitement avec les mets suivants.
              </p>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div
                  v-for="accord in product.foodPairings"
                  :key="accord.label"
                  class="bg-cave-50 border border-cave-100 hover:border-gold-400/40
                         rounded-xl p-4 text-center transition-all duration-200 group"
                >
                  <span class="text-3xl mb-3 block">{{ accord.emoji }}</span>
                  <p class="text-cave-700 text-sm font-medium group-hover:text-gold-600 transition-colors">
                    {{ accord.label }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Avis clients -->
            <div v-else-if="activeTab === 'avis'">
              <div class="grid lg:grid-cols-3 gap-8 mb-8">
                <!-- Score global -->
                <div class="bg-cave-50 border border-cave-100 rounded-2xl p-6 text-center">
                  <p class="font-serif text-gold-400 text-6xl font-bold mb-1">{{ product.stars }}</p>
                  <div class="flex justify-center gap-0.5 mb-2">
                    <span v-for="s in 5" :key="s" class="text-xl"
                          :class="s <= product.stars ? 'text-gold-400' : 'text-cave-200'">★</span>
                  </div>
                  <p class="text-cave-400 text-sm">{{ product.reviews }} avis clients</p>
                </div>

                <!-- Barres notes -->
                <div class="lg:col-span-2 flex flex-col justify-center gap-2">
                  <div v-for="bar in ratingBars" :key="bar.stars" class="flex items-center gap-3">
                    <span class="text-cave-500 text-xs w-4 text-right shrink-0">{{ bar.stars }}★</span>
                    <div class="flex-1 bg-cave-100 rounded-full h-2 overflow-hidden">
                      <div class="bg-gold-400 h-full rounded-full transition-all duration-500"
                           :style="{ width: bar.pct + '%' }" />
                    </div>
                    <span class="text-cave-400 text-xs w-8 shrink-0">{{ bar.pct }}%</span>
                  </div>
                </div>
              </div>

              <!-- Liste avis -->
              <div class="flex flex-col gap-4 mb-6">
                <div
                  v-for="avis in product.avis"
                  :key="avis.id"
                  class="bg-white border border-cave-100 rounded-xl p-5"
                >
                  <div class="flex items-start justify-between mb-3">
                    <div class="flex items-center gap-3">
                      <div class="w-9 h-9 rounded-full bg-gold-400/15 flex items-center justify-center
                                  font-serif text-gold-600 font-bold text-sm">
                        {{ avis.initials }}
                      </div>
                      <div>
                        <p class="text-cave-800 text-sm font-semibold">{{ avis.name }}</p>
                        <p class="text-cave-400 text-xs">{{ avis.date }}</p>
                      </div>
                    </div>
                    <div class="flex gap-0.5">
                      <span v-for="s in 5" :key="s" class="text-sm"
                            :class="s <= avis.stars ? 'text-gold-400' : 'text-cave-200'">★</span>
                    </div>
                  </div>
                  <p class="text-cave-600 text-sm leading-relaxed">{{ avis.text }}</p>
                </div>
              </div>

              <!-- Laisser un avis -->
              <div class="bg-cave-50 border border-cave-100 rounded-2xl p-6">
                <h3 class="font-serif text-cave-800 text-lg font-semibold mb-4">Laisser un avis</h3>
                <div class="flex gap-2 mb-4">
                  <button
                    v-for="s in 5"
                    :key="s"
                    @click="newReview.stars = s"
                    class="text-2xl transition-colors duration-150 bg-transparent border-none cursor-pointer"
                    :class="s <= newReview.stars ? 'text-gold-400' : 'text-cave-300 hover:text-gold-300'"
                  >★</button>
                </div>
                <textarea
                  v-model="newReview.text"
                  placeholder="Partagez votre expérience avec ce produit…"
                  rows="3"
                  class="w-full border border-cave-200 bg-white rounded-xl text-cave-700 text-sm
                         px-4 py-3 outline-none focus:border-gold-400 transition-colors
                         resize-none placeholder:text-cave-400"
                />
                <button
                  @click="submitReview"
                  class="mt-3 bg-cave-800 hover:bg-gold-400 text-white hover:text-cave-800
                         text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-lg
                         border-none cursor-pointer transition-all duration-200"
                >
                  Publier l'avis
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════
           PRODUITS SIMILAIRES
      ══════════════════════════════════════════════════ -->
      <section class="py-16 px-8">
        <div class="max-w-screen-xl mx-auto">
          <div class="flex items-end justify-between mb-8">
            <div>
              <p class="text-gold-600 text-xs tracking-[0.2em] uppercase mb-1">Dans la même veine</p>
              <h2 class="font-serif text-cave-800 text-3xl font-bold">Vous Aimerez Aussi</h2>
            </div>
            <router-link to="/catalogue" class="text-gold-600 hover:text-gold-500 text-sm no-underline transition-colors">
              Voir tout →
            </router-link>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="sim in similarProducts"
              :key="sim.id"
              class="group bg-white border border-cave-100 hover:border-gold-400/40
                     rounded-xl overflow-hidden cursor-pointer transition-all duration-300
                     hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              @click="router.push(`/produit/${sim.id}`)"
            >
              <div class="h-40 overflow-hidden">
                <img :src="sim.image" :alt="sim.name"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div class="p-4">
                <p class="text-cave-400 text-[0.6rem] tracking-widest uppercase mb-1">{{ sim.region }}</p>
                <h4 class="font-serif text-cave-800 text-sm font-semibold leading-snug mb-2
                           group-hover:text-gold-600 transition-colors line-clamp-2">
                  {{ sim.name }}
                </h4>
                <div class="flex items-center justify-between">
                  <span class="text-cave-800 font-bold text-sm">{{ formatPrice(sim.price) }}
                    <span class="text-cave-400 font-normal text-xs">FCFA</span>
                  </span>
                  <button
                    @click.stop="cartStore.addItem(sim)"
                    class="text-[0.6rem] bg-cave-100 hover:bg-gold-400 text-cave-600
                           hover:text-cave-800 font-bold tracking-widest uppercase
                           px-2.5 py-1.5 rounded border-none cursor-pointer transition-all duration-200"
                  >
                    + Panier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </template>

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
        <span class="text-gold-400 text-base">✓</span>
        Ajouté au panier !
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

// 🔌 Remplacer par : import { productService } from '@/services/api'

defineOptions({ name: 'ProductView' })

interface Product {
  id: number
  name: string
  typeLabel: string
  region: string
  detail: string
  price: number
  oldPrice: number | null
  stars: number
  reviews: number
  stock: number
  badge?: string
  images: string[]
  description: string
  tastingNotes: Array<{ label: string; text: string }>
  quickSpecs: Array<{ label: string; value: string }>
  fullSpecs: Array<{ label: string; value: string }>
  foodPairings: Array<{ emoji: string; label: string }>
  avis: Array<{ id: number; name: string; initials: string; stars: number; date: string; text: string }>
}

const route     = useRoute()
const router    = useRouter()
const cartStore = useCartStore()

const activeImage = ref(0)
const activeTab   = ref('description')
const qty         = ref(1)
const isFavorite  = ref(false)
const showToast   = ref(false)
const isLoading   = ref(false)

const newReview = ref({ stars: 5, text: '' })

const tabs = [
  { key: 'description', label: 'Description' },
  { key: 'fiche',       label: 'Fiche Technique' },
  { key: 'accords',     label: 'Accords Mets & Vins' },
  { key: 'avis',        label: 'Avis' },
]

const garanties = [
  { icon: '✅', label: 'Produit authentique' },
  { icon: '🚚', label: 'Livraison 24-48h' },
  { icon: '🎁', label: 'Emballage cadeau offert' },
  { icon: '🔒', label: 'Paiement sécurisé' },
]

const ratingBars = [
  { stars: 5, pct: 68 },
  { stars: 4, pct: 20 },
  { stars: 3, pct: 8  },
  { stars: 2, pct: 3  },
  { stars: 1, pct: 1  },
]

// ── Mock produits ──────────────────────────────────────────────
// 🔌 Remplacer par : const { data } = await productService.getById(route.params.id)
const MOCK_PRODUCTS: Record<number, Product> = {
  1: {
    id: 1, name: 'Château Margaux Premier Cru', typeLabel: 'Vin Rouge',
    region: 'Bordeaux · France', detail: 'Millésime 2018 · 75cl · AOC Margaux',
    price: 85000, oldPrice: 95000, stars: 5, reviews: 24, stock: 8, badge: 'Promo',
    images: [
      'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80&auto=format&fit=crop',
    ],
    description: 'Le Château Margaux est l\'un des cinq premiers crus classés de Bordeaux, dont la réputation n\'est plus à faire. Le millésime 2018 est exceptionnel, issu d\'une année solaire et généreuse qui a permis une maturité parfaite des raisins. Un vin d\'une élégance rare, destiné à traverser le temps.',
    tastingNotes: [
      { label: 'À l\'œil',   text: 'Robe grenat sombre aux reflets violets, belle brillance et grande profondeur de couleur.' },
      { label: 'Au nez',     text: 'Bouquet complexe de cassis, de mûre, de violette et d\'épices douces avec des notes de cèdre.' },
      { label: 'En bouche',  text: 'Attaque soyeuse, tanins fins et enrobés, belle longueur avec une finale persistante aux notes torréfiées.' },
    ],
    quickSpecs: [
      { label: 'Appellation', value: 'AOC Margaux' },
      { label: 'Millésime',   value: '2018' },
      { label: 'Contenance',  value: '75 cl' },
      { label: 'Alcool',      value: '13,5% vol.' },
    ],
    fullSpecs: [
      { label: 'Domaine',      value: 'Château Margaux' },
      { label: 'Appellation',  value: 'AOC Margaux Premier Cru Classé' },
      { label: 'Millésime',    value: '2018' },
      { label: 'Cépage(s)',    value: 'Cabernet Sauvignon 87%, Merlot 8%, Petit Verdot 5%' },
      { label: 'Contenance',   value: '75 cl' },
      { label: 'Degré',        value: '13,5% vol.' },
      { label: 'Élevage',      value: '18 mois en barriques de chêne neuf' },
      { label: 'Service',      value: '16–18°C' },
      { label: 'Garde',        value: 'Jusqu\'en 2040+' },
      { label: 'Région',       value: 'Médoc, Bordeaux, France' },
    ],
    foodPairings: [
      { emoji: '🥩', label: 'Viandes rouges' },
      { emoji: '🦆', label: 'Canard & gibier' },
      { emoji: '🧀', label: 'Fromages affinés' },
      { emoji: '🍄', label: 'Champignons' },
    ],
    avis: [
      { id: 1, name: 'Jean-Paul E.', initials: 'JE', stars: 5, date: 'Décembre 2024', text: 'Exceptionnel. Un vin d\'une complexité et d\'une élégance rares. Je l\'ai servi lors d\'un dîner d\'affaires et mes convives étaient subjugués.' },
      { id: 2, name: 'Marie-Claire N.', initials: 'MC', stars: 5, date: 'Novembre 2024', text: 'Le meilleur Bordeaux que j\'ai jamais goûté au Cameroun. Livraison parfaite, bouteille bien protégée. Je recommande sans hésiter.' },
      { id: 3, name: 'David A.', initials: 'DA', stars: 4, date: 'Octobre 2024', text: 'Très bon vin, conforme à la description. Tanins soyeux, belle longueur en bouche. Légèrement en deçà de mes attentes pour un 2018 mais reste excellent.' },
    ],
  },
  2: {
    id: 2, name: 'Glenfiddich 18 ans Single Malt', typeLabel: 'Whisky',
    region: 'Speyside · Écosse', detail: '70cl · 40% vol. · Single Malt',
    price: 62000, oldPrice: null, stars: 5, reviews: 18, stock: 12, badge: 'Nouveau',
    images: [
      'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80&auto=format&fit=crop',
    ],
    description: 'Le Glenfiddich 18 ans est l\'un des Single Malts les plus récompensés au monde. Vieilli pendant au moins 18 ans dans des fûts de chêne espagnol Oloroso et américain, il révèle une complexité et une profondeur exceptionnelles.',
    tastingNotes: [
      { label: 'À l\'œil',  text: 'Belle robe ambrée aux reflets dorés, limpide et brillante.' },
      { label: 'Au nez',    text: 'Riche et complexe : notes de fruits secs, d\'épices, de chêne toasté et de caramel.' },
      { label: 'En bouche', text: 'Plein et savoureux, avec des notes de pomme séchée, de cannelle, de gingembre et une longue finale chaleureuse.' },
    ],
    quickSpecs: [
      { label: 'Distillerie', value: 'Glenfiddich' },
      { label: 'Âge',         value: '18 ans' },
      { label: 'Contenance',  value: '70 cl' },
      { label: 'Alcool',      value: '40% vol.' },
    ],
    fullSpecs: [
      { label: 'Distillerie',  value: 'Glenfiddich' },
      { label: 'Région',       value: 'Speyside, Écosse' },
      { label: 'Âge',          value: '18 ans minimum' },
      { label: 'Fûts',         value: 'Chêne espagnol Oloroso & chêne américain' },
      { label: 'Contenance',   value: '70 cl' },
      { label: 'Degré',        value: '40% vol.' },
      { label: 'Non filtré',   value: 'Non coloré à froid' },
      { label: 'Service',      value: 'Pur ou avec une goutte d\'eau' },
    ],
    foodPairings: [
      { emoji: '🍫', label: 'Chocolat noir' },
      { emoji: '🧀', label: 'Fromage bleu' },
      { emoji: '🥩', label: 'Viandes fumées' },
      { emoji: '🍑', label: 'Fruits secs' },
    ],
    avis: [
      { id: 1, name: 'Patrick M.', initials: 'PM', stars: 5, date: 'Janvier 2025', text: 'Le meilleur Single Malt que j\'ai eu à Yaoundé. Complexité incroyable, finale longue et chaleureuse. Parfait pour un bon cigar.' },
      { id: 2, name: 'Sophie K.', initials: 'SK', stars: 5, date: 'Décembre 2024', text: 'Cadeau pour mon mari qui est connaisseur. Il était ravi ! La bouteille était parfaitement emballée et livrée le lendemain.' },
    ],
  },
}

const product = computed(() => {
  const id = parseInt(route.params.id as string)
  // 🔌 Vrai appel : await productService.getById(id)
  return MOCK_PRODUCTS[id] || MOCK_PRODUCTS[1]
})

const similarProducts = computed(() => [
  { id: 3,  name: 'Moët & Chandon Impérial',  region: 'Champagne · France',  price: 38000, image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=70&auto=format&fit=crop' },
  { id: 4,  name: 'Hennessy VS',               region: 'Cognac · France',     price: 28000, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=70&auto=format&fit=crop' },
  { id: 7,  name: 'Macallan 12 ans',           region: 'Speyside · Écosse',   price: 55000, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
  { id: 14, name: 'Johnnie Walker Blue',        region: 'Écosse',              price: 95000, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=70&auto=format&fit=crop' },
])

// Reset image à chaque changement de produit
watch(() => route.params.id, () => { activeImage.value = 0; activeTab.value = 'description' })

function formatPrice(n: number) {
  return new Intl.NumberFormat('fr-CM').format(n)
}
function toggleFavorite() {
  isFavorite.value = !isFavorite.value
  // 🔌 userService.addFavorite(product.value.id)
}
function addToCart() {
  for (let i = 0; i < qty.value; i++) {
    cartStore.addItem(product.value)
  }
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}
function submitReview() {
  if (!newReview.value.text.trim()) return
  // 🔌 reviewService.create(product.value.id, newReview.value)
  alert('Merci pour votre avis ! Il sera publié après modération.')
  newReview.value = { stars: 5, text: '' }
}
</script>