<template>
  <!--
    COFFRETS VIEW — Eau de Vie · Cave & Spiritueux
    ✅ Vue 3 Composition API + Tailwind
    ✅ Hero plein écran immersif + grille éditoriale coffrets
    ✅ Filtres par occasion, tri, hover reveal CTA
    ✅ Cohérent avec cave-* / gold-*
  -->
  <div class="min-h-screen font-sans bg-cave-900">

    <!-- ══ HERO ══════════════════════════════════════════════ -->
    <section class="relative h-[70vh] min-h-[480px] flex items-end overflow-hidden">

      <!-- Image fond -->
      <img
        src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1600&q=85&auto=format&fit=crop&crop=center"
        alt="Coffrets cadeaux Eau de Vie"
        class="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      <!-- Overlays -->
      <div class="absolute inset-0 bg-gradient-to-t from-cave-900 via-cave-900/50 to-cave-900/10" />
      <div class="absolute inset-0 bg-gradient-to-r from-cave-900/60 via-transparent to-transparent" />

      <!-- Grain -->
      <div class="absolute inset-0 opacity-[0.05] pointer-events-none"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/><feColorMatrix type=%22saturate%22 values=%220%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22/></svg>')" />

      <!-- Contenu hero -->
      <div class="relative z-10 max-w-screen-xl mx-auto px-8 pb-16 w-full">
        <p class="text-gold-400 text-[0.62rem] tracking-[0.32em] uppercase mb-3 flex items-center gap-2">
          <span class="w-8 h-px bg-gold-400/60 inline-block" />
          Collection Cadeaux
        </p>
        <h1 class="font-serif text-cave-50 leading-tight mb-4"
            style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(2.2rem,5vw,3.8rem)">
          Offrez l'exception
        </h1>
        <p class="text-cave-300 text-[0.92rem] max-w-md leading-relaxed mb-8">
          Des coffrets soigneusement composés pour chaque occasion — anniversaires,
          fêtes, mariages ou simplement pour le plaisir d'offrir.
        </p>
        <!-- Stats -->
        <div class="flex flex-wrap gap-8">
          <div v-for="s in heroStats" :key="s.label" class="flex flex-col">
            <span class="font-serif text-gold-400 text-2xl font-bold"
                  style="font-family:'Playfair Display',Georgia,serif">{{ s.value }}</span>
            <span class="text-cave-500 text-[0.65rem] tracking-[0.15em] uppercase mt-0.5">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <!-- Déco ligne bas -->
      <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
    </section>

    <!-- ══ BARRE FILTRES ══════════════════════════════════════ -->
    <section class="sticky top-16 z-30 bg-cave-800/95 border-b border-gold-400/10"
             style="backdrop-filter:blur(12px)">
      <div class="max-w-screen-xl mx-auto px-8 py-4 flex flex-wrap items-center justify-between gap-4">

        <!-- Filtres occasions -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="f in filters"
            :key="f.key"
            @click="activeFilter = f.key"
            class="text-[0.72rem] tracking-[0.12em] uppercase px-4 py-2 rounded
                   border transition-all duration-200 cursor-pointer"
            :class="activeFilter === f.key
              ? 'bg-gold-400 border-gold-400 text-cave-900 font-semibold'
              : 'bg-transparent border-cave-600/50 text-cave-400 hover:border-gold-400/50 hover:text-gold-400'"
          >
            {{ f.icon }} {{ f.label }}
          </button>
        </div>

        <!-- Tri + compteur -->
        <div class="flex items-center gap-4">
          <span class="text-cave-500 text-[0.72rem]">
            {{ filteredCoffrets.length }} coffret{{ filteredCoffrets.length > 1 ? 's' : '' }}
          </span>
          <select
            v-model="sortBy"
            class="bg-cave-700/60 border border-cave-600/50 rounded text-cave-300
                   text-[0.72rem] px-3 py-2 outline-none focus:border-gold-400
                   transition-colors duration-200 cursor-pointer"
          >
            <option value="featured">Mis en avant</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="new">Nouveautés</option>
          </select>
        </div>
      </div>
    </section>

    <!-- ══ GRILLE COFFRETS ════════════════════════════════════ -->
    <section class="max-w-screen-xl mx-auto px-8 py-16">

      <!-- Coffret FEATURED (large) -->
      <div v-if="featuredCoffret && activeFilter === 'all'"
           class="mb-12 group relative rounded-2xl overflow-hidden cursor-pointer bg-cave-800
                  border border-gold-400/10 hover:border-gold-400/30 transition-all duration-300
                  shadow-[0_8px_40px_rgba(0,0,0,0.4)]"
           @click="openCoffret(featuredCoffret)">
        <div class="grid md:grid-cols-2 min-h-[320px]">
          <!-- Image -->
          <div class="relative overflow-hidden">
            <img :src="featuredCoffret.image" :alt="featuredCoffret.name"
                 class="w-full h-full object-cover min-h-[260px]
                        group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-r from-transparent to-cave-800/80 hidden md:block" />
            <span class="absolute top-4 left-4 bg-gold-400 text-cave-900 text-[0.62rem]
                         font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded">
              ✦ Coup de cœur
            </span>
          </div>
          <!-- Contenu -->
          <div class="flex flex-col justify-center p-8 lg:p-12">
            <p class="text-gold-400/70 text-[0.62rem] tracking-[0.22em] uppercase mb-2">
              {{ featuredCoffret.occasion }}
            </p>
            <h2 class="font-serif text-cave-100 text-2xl lg:text-3xl font-semibold mb-3 leading-snug"
                style="font-family:'Playfair Display',Georgia,serif">
              {{ featuredCoffret.name }}
            </h2>
            <p class="text-cave-400 text-[0.82rem] leading-relaxed mb-5">
              {{ featuredCoffret.description }}
            </p>
            <!-- Contenu du coffret -->
            <ul class="flex flex-col gap-1.5 mb-6">
              <li v-for="item in featuredCoffret.contents" :key="item"
                  class="text-cave-400 text-[0.76rem] flex items-center gap-2">
                <span class="text-gold-400 text-[0.6rem]">✦</span> {{ item }}
              </li>
            </ul>
            <div class="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p class="text-cave-500 text-[0.68rem] uppercase tracking-wider mb-0.5">Prix</p>
                <p class="font-serif text-gold-400 text-2xl font-bold"
                   style="font-family:'Playfair Display',Georgia,serif">
                  {{ formatPrice(featuredCoffret.price) }}
                </p>
              </div>
              <button
                @click.stop="addToCart(featuredCoffret)"
                class="bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                       text-[0.76rem] tracking-[0.12em] uppercase px-6 py-3 rounded
                       border-none cursor-pointer transition-all duration-200
                       flex items-center gap-2 group/btn"
              >
                Ajouter au panier
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                     class="group-hover/btn:translate-x-0.5 transition-transform duration-200">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Grille standard -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="coffret in filteredCoffrets.filter(c => !c.featured || activeFilter !== 'all')"
          :key="coffret.id"
          class="group relative bg-cave-800 rounded-xl overflow-hidden border border-gold-400/10
                 hover:border-gold-400/30 transition-all duration-300 cursor-pointer
                 shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.5)]
                 hover:-translate-y-1"
          @click="openCoffret(coffret)"
        >
          <!-- Image -->
          <div class="relative h-56 overflow-hidden">
            <img :src="coffret.image" :alt="coffret.name"
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-cave-800 via-cave-800/20 to-transparent" />

            <!-- Badges -->
            <div class="absolute top-3 left-3 flex gap-2 flex-wrap">
              <span v-if="coffret.isNew"
                    class="bg-emerald-500/90 text-white text-[0.58rem] font-bold
                           tracking-[0.12em] uppercase px-2.5 py-1 rounded">
                Nouveau
              </span>
              <span v-if="coffret.isBestseller"
                    class="bg-gold-400/90 text-cave-900 text-[0.58rem] font-bold
                           tracking-[0.12em] uppercase px-2.5 py-1 rounded">
                Best-seller
              </span>
            </div>

            <!-- Favoris -->
            <button
              @click.stop="toggleFavorite(coffret)"
              class="absolute top-3 right-3 w-8 h-8 rounded-full bg-cave-900/60
                     flex items-center justify-center border border-cave-600/40
                     hover:border-gold-400/50 transition-all duration-200
                     bg-transparent cursor-pointer"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                   :class="coffret.isFavorite ? 'text-gold-400 fill-current' : 'text-cave-400'">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          <!-- Infos -->
          <div class="p-5">
            <p class="text-gold-400/60 text-[0.6rem] tracking-[0.2em] uppercase mb-1.5">
              {{ coffret.occasion }}
            </p>
            <h3 class="font-serif text-cave-100 text-[1.05rem] font-semibold mb-2 leading-snug"
                style="font-family:'Playfair Display',Georgia,serif">
              {{ coffret.name }}
            </h3>
            <p class="text-cave-500 text-[0.76rem] leading-relaxed mb-4 line-clamp-2">
              {{ coffret.description }}
            </p>

            <!-- Contenu aperçu -->
            <div class="flex flex-wrap gap-1.5 mb-4">
              <span v-for="tag in coffret.tags" :key="tag"
                    class="bg-cave-700/60 border border-cave-600/40 rounded
                           text-cave-400 text-[0.6rem] px-2 py-0.5">
                {{ tag }}
              </span>
            </div>

            <!-- Prix + CTA -->
            <div class="flex items-center justify-between pt-3 border-t border-cave-700/60">
              <div>
                <p v-if="coffret.oldPrice" class="text-cave-600 text-[0.68rem] line-through">
                  {{ formatPrice(coffret.oldPrice) }}
                </p>
                <p class="font-serif text-gold-400 text-lg font-bold"
                   style="font-family:'Playfair Display',Georgia,serif">
                  {{ formatPrice(coffret.price) }}
                </p>
              </div>
              <button
                @click.stop="addToCart(coffret)"
                class="bg-cave-700 hover:bg-gold-400 text-cave-300 hover:text-cave-900
                       border border-cave-600 hover:border-gold-400 rounded
                       text-[0.68rem] font-semibold tracking-[0.1em] uppercase
                       px-4 py-2.5 transition-all duration-200 cursor-pointer flex items-center gap-1.5"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Ajouter
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty state -->
      <div v-if="filteredCoffrets.length === 0"
           class="text-center py-20 text-cave-500">
        <p class="text-4xl mb-4">🎁</p>
        <p class="text-[0.9rem]">Aucun coffret pour cette occasion pour l'instant.</p>
      </div>
    </section>

    <!-- ══ BANDEAU PERSONNALISATION ════════════════════════════ -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-cave-800 to-cave-700" />
      <div class="absolute inset-0 opacity-[0.03]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><path d=%22M30 0 L60 30 L30 60 L0 30 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221%22/></svg>')" />
      <div class="relative z-10 max-w-screen-xl mx-auto px-8 py-16 flex flex-wrap items-center justify-between gap-8">
        <div>
          <p class="text-gold-400 text-[0.62rem] tracking-[0.25em] uppercase mb-2">Sur mesure</p>
          <h2 class="font-serif text-cave-100 text-2xl lg:text-3xl font-semibold"
              style="font-family:'Playfair Display',Georgia,serif">
            Coffret personnalisé ?
          </h2>
          <p class="text-cave-400 text-[0.84rem] mt-2 max-w-md leading-relaxed">
            Notre équipe compose pour vous un coffret unique selon vos goûts,
            votre budget et l'occasion. Message personnalisé inclus.
          </p>
        </div>
        <router-link
          to="/contact"
          class="bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                 text-[0.78rem] tracking-[0.14em] uppercase px-8 py-4 rounded
                 no-underline transition-all duration-200 flex items-center gap-2 whitespace-nowrap group"
        >
          Nous contacter
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
               class="group-hover:translate-x-0.5 transition-transform duration-200">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </router-link>
      </div>
    </section>

    <!-- ══ MODAL DÉTAIL COFFRET ═══════════════════════════════ -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="selectedCoffret"
           class="fixed inset-0 bg-cave-900/80 z-50 flex items-center justify-center p-4 lg:p-8"
           @click.self="selectedCoffret = null">
        <div class="bg-cave-800 border border-gold-400/20 rounded-2xl max-w-2xl w-full max-h-[90vh]
                    overflow-y-auto shadow-[0_40px_80px_rgba(0,0,0,0.7)]">
          <!-- Image modal -->
          <div class="relative h-64 overflow-hidden rounded-t-2xl">
            <img :src="selectedCoffret.image" :alt="selectedCoffret.name"
                 class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-cave-800 via-transparent to-transparent" />
            <button @click="selectedCoffret = null"
                    class="absolute top-4 right-4 w-9 h-9 bg-cave-900/70 rounded-full
                           flex items-center justify-center text-cave-300 hover:text-gold-400
                           border border-cave-600/40 hover:border-gold-400/50
                           transition-all duration-200 bg-transparent cursor-pointer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <!-- Body modal -->
          <div class="p-8">
            <p class="text-gold-400/70 text-[0.62rem] tracking-[0.22em] uppercase mb-2">{{ selectedCoffret.occasion }}</p>
            <h2 class="font-serif text-cave-100 text-2xl font-semibold mb-3"
                style="font-family:'Playfair Display',Georgia,serif">
              {{ selectedCoffret.name }}
            </h2>
            <p class="text-cave-400 text-[0.84rem] leading-relaxed mb-6">{{ selectedCoffret.description }}</p>
            <div class="mb-6">
              <p class="text-cave-400 text-[0.7rem] tracking-[0.18em] uppercase mb-3 font-medium">
                Contenu du coffret
              </p>
              <ul class="space-y-2">
                <li v-for="item in selectedCoffret.contents" :key="item"
                    class="flex items-center gap-2.5 text-cave-300 text-[0.82rem]">
                  <span class="text-gold-400 text-[0.6rem]">✦</span> {{ item }}
                </li>
              </ul>
            </div>
            <div class="flex items-center justify-between pt-5 border-t border-cave-700/60">
              <p class="font-serif text-gold-400 text-2xl font-bold"
                 style="font-family:'Playfair Display',Georgia,serif">
                {{ formatPrice(selectedCoffret.price) }}
              </p>
              <button @click="addToCart(selectedCoffret); selectedCoffret = null"
                      class="bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                             text-[0.78rem] tracking-[0.12em] uppercase px-6 py-3.5 rounded
                             border-none cursor-pointer transition-all duration-200 flex items-center gap-2">
                Ajouter au panier
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Toast panier -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div v-if="toastMsg"
           class="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60]
                  bg-cave-700 border border-gold-400/30 rounded-full
                  px-6 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)]
                  text-cave-200 text-[0.78rem] flex items-center gap-2.5 whitespace-nowrap">
        <span class="text-gold-400">✓</span> {{ toastMsg }}
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
// import { useCartStore } from '@/stores/cart'

defineOptions({ name: 'CoffretsView' })

// const cartStore = useCartStore()

interface Coffret {
  id: number
  name: string
  description: string
  occasion: string
  occasionKey: string
  price: number
  oldPrice?: number
  image: string
  contents: string[]
  tags: string[]
  featured?: boolean
  isNew?: boolean
  isBestseller?: boolean
  isFavorite?: boolean
}

const activeFilter  = ref('all')
const sortBy        = ref('featured')
const selectedCoffret = ref<Coffret | null>(null)
const toastMsg      = ref('')

const heroStats = [
  { value: '28+',   label: 'Coffrets disponibles' },
  { value: '100%',  label: 'Emballage cadeau offert' },
  { value: '48h',   label: 'Livraison express' },
  { value: '5★',    label: 'Satisfaction client' },
]

const filters = [
  { key: 'all',         label: 'Tous',          icon: '🎁' },
  { key: 'anniversaire',label: 'Anniversaire',  icon: '🎂' },
  { key: 'mariage',     label: 'Mariage',       icon: '💍' },
  { key: 'fetes',       label: 'Fêtes',         icon: '🥂' },
  { key: 'business',    label: 'Business',      icon: '💼' },
  { key: 'decouverte',  label: 'Découverte',    icon: '🍷' },
]

const coffrets = ref<Coffret[]>([
  {
    id: 1,
    name: 'Grand Cru Prestige',
    description: 'Notre coffret signature — une sélection d\'exception pour les connaisseurs les plus exigeants, présentée dans un écrin de bois noble.',
    occasion: 'Toutes occasions',
    occasionKey: 'all',
    price: 185000,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80&auto=format&fit=crop',
    contents: ['Château Margaux 2018 (75cl)', 'Hennessy XO (35cl)', 'Dom Pérignon Brut 2015 (75cl)', 'Flûtes à champagne gravées (×2)', 'Livret de dégustation'],
    tags: ['Vin rouge', 'Cognac', 'Champagne'],
    featured: true,
    isBestseller: true,
    isFavorite: false,
  },
  {
    id: 2,
    name: 'Duo Romantique',
    description: 'Champagne et chocolats fins pour une soirée inoubliable à deux.',
    occasion: 'Anniversaire',
    occasionKey: 'anniversaire',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop',
    contents: ['Moët & Chandon Brut (75cl)', 'Baileys Irish Cream (35cl)', 'Chocolats belges artisanaux'],
    tags: ['Champagne', 'Liqueur', 'Chocolat'],
    isNew: true,
    isFavorite: false,
  },
  {
    id: 3,
    name: 'L\'Amateur de Whisky',
    description: 'Un voyage à travers les plus belles distilleries d\'Écosse et d\'Irlande.',
    occasion: 'Découverte',
    occasionKey: 'decouverte',
    price: 98000,
    oldPrice: 115000,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&q=80&auto=format&fit=crop',
    contents: ['Glenfiddich 15 ans (50cl)', 'Macallan 12 ans (50cl)', 'Jameson Triple Distilled (35cl)', 'Verres à whisky (×2)', 'Guide de dégustation'],
    tags: ['Single Malt', 'Blend', 'Irlandais'],
    isBestseller: true,
    isFavorite: false,
  },
  {
    id: 4,
    name: 'Mariage d\'Exception',
    description: 'Sublimez la table des mariés avec cette sélection de prestige, livrée avec carte personnalisée.',
    occasion: 'Mariage',
    occasionKey: 'mariage',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1470158499416-75be9aa0c4db?w=600&q=80&auto=format&fit=crop',
    contents: ['Krug Grande Cuvée (75cl)', 'Château Pétrus 2016 (75cl)', 'Cognac Rémy Martin XO (70cl)', 'Coffret bois gravé prénom'],
    tags: ['Champagne', 'Bordeaux', 'Cognac'],
    isFavorite: false,
  },
  {
    id: 5,
    name: 'Box Fêtes & Célébrations',
    description: 'Tout ce qu\'il faut pour une soirée mémorable : bulles, digestifs et gourmandises.',
    occasion: 'Fêtes',
    occasionKey: 'fetes',
    price: 78000,
    image: 'https://images.unsplash.com/photo-1574346916636-5e67a4a7f8d6?w=600&q=80&auto=format&fit=crop',
    contents: ['Champagne Ruinart Blanc (75cl)', 'Gin Hendrick\'s (50cl)', 'Tonic Fever-Tree (×4)', 'Snacks fins assortis'],
    tags: ['Champagne', 'Gin', 'Tonic'],
    isNew: true,
    isFavorite: false,
  },
  {
    id: 6,
    name: 'Prestige Corporate',
    description: 'Marquez les esprits avec un cadeau d\'entreprise raffiné, personnalisable à votre identité.',
    occasion: 'Business',
    occasionKey: 'business',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=80&auto=format&fit=crop',
    contents: ['Château Lafite Rothschild (75cl)', 'Armagnac Vintage (70cl)', 'Coffret cuir estampillé logo', 'Carte de vœux personnalisée'],
    tags: ['Bordeaux', 'Armagnac', 'Personnalisé'],
    isBestseller: true,
    isFavorite: false,
  },
  {
    id: 7,
    name: 'Initiation Vins du Monde',
    description: 'Parfait pour un néophyte curieux : six références accessibles et commentées.',
    occasion: 'Découverte',
    occasionKey: 'decouverte',
    price: 52000,
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=80&auto=format&fit=crop',
    contents: ['Malbec Argentin (75cl)', 'Rioja Espagnol (75cl)', 'Sauvignon Blanc Loire (75cl)', 'Fiches de dégustation (×3)'],
    tags: ['Rouge', 'Blanc', 'Monde'],
    isFavorite: false,
  },
])

const featuredCoffret = computed(() =>
  coffrets.value.find(c => c.featured)
)

const filteredCoffrets = computed(() => {
  let list = coffrets.value.filter(c =>
    activeFilter.value === 'all' || c.occasionKey === activeFilter.value
  )
  if (sortBy.value === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sortBy.value === 'new')        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
  return list
})

function formatPrice(p: number): string {
  return new Intl.NumberFormat('fr-FR').format(p) + ' FCFA'
}

function openCoffret(c: Coffret) {
  selectedCoffret.value = c
}

function toggleFavorite(c: Coffret) {
  c.isFavorite = !c.isFavorite
}

let toastTimer: ReturnType<typeof setTimeout> | null = null
function addToCart(c: Coffret) {
  // cartStore.addItem(c)
  toastMsg.value = `"${c.name}" ajouté au panier`
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastMsg.value = '' }, 2800)
}
</script>