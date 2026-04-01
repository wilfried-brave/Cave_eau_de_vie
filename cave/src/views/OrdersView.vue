<template>
  <div class="bg-cave-50 font-sans min-h-screen">

    <!-- ══════════════════════════════════════════════════════
         HEADER PAGE
    ══════════════════════════════════════════════════════ -->
    <div class="bg-white border-b border-cave-100 px-8 py-5">
      <div class="max-w-screen-xl mx-auto">
        <nav class="flex items-center gap-2 text-cave-400 text-xs tracking-widest uppercase mb-3">
          <router-link to="/" class="hover:text-gold-400 transition-colors no-underline">Accueil</router-link>
          <span class="opacity-30">/</span>
          <router-link to="/account" class="hover:text-gold-400 transition-colors no-underline">Mon Compte</router-link>
          <span class="opacity-30">/</span>
          <span class="text-cave-600">Mes Commandes</span>
        </nav>
        <div class="flex items-center justify-between">
          <div>
            <h1 class="font-serif text-cave-800 text-2xl font-bold">Mes Commandes</h1>
            <p class="text-cave-400 text-sm mt-0.5">
              {{ filteredOrders.length }} commande{{ filteredOrders.length > 1 ? 's' : '' }}
            </p>
          </div>
          <router-link
            to="/catalogue"
            class="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300
                   text-cave-800 font-semibold text-xs tracking-widest uppercase
                   px-5 py-2.5 rounded-lg no-underline transition-colors duration-200"
          >
            + Nouvelle Commande
          </router-link>
        </div>
      </div>
    </div>

    <div class="max-w-screen-xl mx-auto px-8 py-8">
      <div class="flex gap-8 items-start">

        <!-- ── SIDEBAR COMPTE ───────────────────────────── -->
        <aside class="hidden lg:block w-56 shrink-0 sticky top-24">
          <div class="bg-white border border-cave-100 rounded-xl overflow-hidden">
            <!-- Avatar -->
            <div class="bg-cave-800 px-5 py-5 text-center">
              <div class="w-14 h-14 rounded-full bg-gold-400/20 flex items-center justify-center
                          font-serif text-gold-400 text-xl font-bold mx-auto mb-2">
                {{ authStore.userInitials }}
              </div>
              <p class="text-white text-sm font-semibold">{{ authStore.userName }}</p>
              <p class="text-cave-400 text-xs mt-0.5">Client fidèle</p>
            </div>
            <!-- Nav compte -->
            <nav class="py-2">
              <router-link
                v-for="link in accountNav"
                :key="link.to"
                :to="link.to"
                class="flex items-center gap-3 px-5 py-2.5 text-sm no-underline
                       transition-colors duration-150"
                :class="link.to === '/account/orders'
                  ? 'bg-gold-400/8 text-gold-600 font-medium border-r-2 border-gold-400'
                  : 'text-cave-600 hover:bg-cave-50 hover:text-cave-800'"
              >
                <span>{{ link.icon }}</span>
                {{ link.label }}
              </router-link>
            </nav>
          </div>
        </aside>

        <!-- ── CONTENU PRINCIPAL ────────────────────────── -->
        <div class="flex-1 min-w-0">

          <!-- Filtres + recherche -->
          <div class="flex flex-wrap gap-3 mb-6 items-center">
            <!-- Statuts -->
            <div class="flex gap-2 flex-wrap">
              <button
                v-for="s in statusFilters"
                :key="s.key"
                @click="activeStatus = s.key"
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs
                       tracking-widest uppercase font-medium border transition-all duration-200 cursor-pointer"
                :class="activeStatus === s.key
                  ? 'text-white border-transparent'
                  : 'border-cave-200 text-cave-500 bg-white hover:border-cave-300'"
                :style="activeStatus === s.key ? { background: s.color, borderColor: s.color } : {}"
              >
                <span class="w-1.5 h-1.5 rounded-full" :style="{ background: activeStatus === s.key ? 'rgba(255,255,255,0.7)' : s.color }" />
                {{ s.label }}
                <span class="opacity-70">({{ s.count }})</span>
              </button>
            </div>

            <!-- Recherche -->
            <div class="relative ml-auto">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="N° commande, produit…"
                class="bg-white border border-cave-100 focus:border-gold-400 rounded-lg
                       text-cave-700 text-xs px-4 py-2 pl-8 outline-none w-52
                       transition-colors placeholder:text-cave-400"
              />
              <svg class="absolute left-2.5 top-1/2 -translate-y-1/2 text-cave-400"
                   width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
          </div>

          <!-- État vide -->
          <div v-if="filteredOrders.length === 0"
               class="bg-white border border-cave-100 rounded-2xl p-16 text-center">
            <p class="text-5xl mb-4">📦</p>
            <p class="font-serif text-cave-700 text-xl mb-2">Aucune commande trouvée</p>
            <p class="text-cave-400 text-sm mb-6">
              {{ activeStatus !== 'toutes' ? 'Essayez un autre statut.' : 'Vous n\'avez pas encore commandé.' }}
            </p>
            <router-link to="/catalogue"
                         class="inline-block bg-gold-400 hover:bg-gold-300 text-cave-800 font-bold
                                text-xs tracking-widest uppercase px-6 py-3 rounded-lg no-underline transition-colors">
              Découvrir notre cave
            </router-link>
          </div>

          <!-- Liste commandes -->
          <div v-else class="flex flex-col gap-4">
            <div
              v-for="order in filteredOrders"
              :key="order.id"
              class="bg-white border border-cave-100 rounded-xl overflow-hidden
                     hover:border-gold-400/30 transition-all duration-200
                     hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            >
              <!-- En-tête commande -->
              <div class="flex items-center justify-between px-5 py-4
                          border-b border-cave-50 flex-wrap gap-3">
                <div class="flex items-center gap-4 flex-wrap">
                  <!-- N° commande -->
                  <div>
                    <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase">Commande</p>
                    <p class="text-cave-800 font-bold text-sm font-mono">{{ order.reference }}</p>
                  </div>
                  <div class="w-px h-8 bg-cave-100 hidden sm:block" />
                  <!-- Date -->
                  <div>
                    <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase">Date</p>
                    <p class="text-cave-700 text-sm">{{ order.date }}</p>
                  </div>
                  <div class="w-px h-8 bg-cave-100 hidden sm:block" />
                  <!-- Total -->
                  <div>
                    <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase">Total</p>
                    <p class="text-cave-800 font-bold text-sm">{{ formatPrice(order.total) }} FCFA</p>
                  </div>
                  <div class="w-px h-8 bg-cave-100 hidden sm:block" />
                  <!-- Paiement -->
                  <div>
                    <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase">Paiement</p>
                    <p class="text-cave-700 text-sm">{{ order.paymentMethod }}</p>
                  </div>
                </div>

                <!-- Statut + actions -->
                <div class="flex items-center gap-3">
                  <span
                    v-if="statusStyle(order.status)"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold
                           tracking-widest uppercase px-3 py-1.5 rounded-full"
                    :class="statusStyle(order.status)!.classes"
                  >
                    <span class="w-1.5 h-1.5 rounded-full" :class="statusStyle(order.status)!.dot" />
                    {{ statusStyle(order.status)!.label }}
                  </span>
                  <button
                    @click="openOrder(order)"
                    class="text-xs text-gold-600 hover:text-gold-500 font-medium
                           tracking-widest uppercase transition-colors bg-transparent
                           border-none cursor-pointer"
                  >
                    Détails →
                  </button>
                </div>
              </div>

              <!-- Articles de la commande -->
              <div class="px-5 py-3">
                <div class="flex items-center gap-3 flex-wrap">
                  <!-- Thumbnails -->
                  <div class="flex -space-x-2">
                    <img
                      v-for="(item, i) in order.items.slice(0, 3)"
                      :key="i"
                      :src="item.image"
                      :alt="item.name"
                      class="w-10 h-10 rounded-lg object-cover border-2 border-white"
                    />
                    <div v-if="order.items.length > 3"
                         class="w-10 h-10 rounded-lg bg-cave-100 border-2 border-white
                                flex items-center justify-center text-cave-500 text-xs font-bold">
                      +{{ order.items.length - 3 }}
                    </div>
                  </div>

                  <!-- Résumé articles -->
                  <div class="flex-1 min-w-0">
                    <p class="text-cave-700 text-sm truncate">
                      {{ order.items.map(i => i.name).join(', ') }}
                    </p>
                    <p class="text-cave-400 text-xs mt-0.5">
                      {{ order.items.reduce((s, i) => s + i.qty, 0) }}
                      article{{ order.items.reduce((s, i) => s + i.qty, 0) > 1 ? 's' : '' }}
                    </p>
                  </div>

                  <!-- Actions rapides -->
                  <div class="flex gap-2 shrink-0">
                    <button
                      v-if="order.status === 'livre'"
                      @click="reorder(order)"
                      class="text-xs border border-cave-200 text-cave-600 hover:border-gold-400
                             hover:text-gold-600 rounded-lg px-3 py-1.5 bg-transparent
                             cursor-pointer transition-all duration-150"
                    >
                      ↻ Recommander
                    </button>
                    <button
                      v-if="order.status === 'en_attente'"
                      @click="cancelOrder(order.id)"
                      class="text-xs border border-red-100 text-red-500 hover:bg-red-50
                             rounded-lg px-3 py-1.5 bg-transparent cursor-pointer
                             transition-all duration-150"
                    >
                      Annuler
                    </button>
                  </div>
                </div>

                <!-- Barre progression livraison -->
                <div v-if="['confirmee', 'en_preparation', 'en_livraison'].includes(order.status)"
                     class="mt-4">
                  <div class="flex items-center justify-between mb-2">
                    <span
                      v-for="step in deliverySteps"
                      :key="step.key"
                      class="flex-1 text-center"
                    >
                      <span
                        class="w-6 h-6 rounded-full flex items-center justify-center
                               text-xs mx-auto mb-1 transition-all duration-300"
                        :class="isStepDone(order.status, step.key)
                          ? 'bg-emerald-500 text-white'
                          : isStepCurrent(order.status, step.key)
                            ? 'bg-gold-400 text-cave-800 animate-pulse'
                            : 'bg-cave-100 text-cave-400'"
                      >
                        {{ step.icon }}
                      </span>
                      <span class="text-[0.58rem] text-cave-400 tracking-wide">{{ step.label }}</span>
                    </span>
                  </div>
                  <!-- Ligne progression -->
                  <div class="h-1 bg-cave-100 rounded-full overflow-hidden mx-6">
                    <div
                      class="h-full bg-gradient-to-r from-gold-400 to-emerald-500 rounded-full
                             transition-all duration-500"
                      :style="{ width: progressPct(order.status) + '%' }"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════
         MODAL DÉTAIL COMMANDE
    ══════════════════════════════════════════════════════ -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="selectedOrder"
        class="fixed inset-0 bg-cave-900/75 z-50 flex items-start justify-center
               overflow-y-auto py-8 px-4"
        @click.self="selectedOrder = null"
      >
        <div class="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden">

          <!-- Modal header -->
          <div class="bg-cave-800 px-6 py-5 flex items-center justify-between">
            <div>
              <p class="text-cave-400 text-xs tracking-widest uppercase mb-0.5">Commande</p>
              <p class="text-white font-bold font-mono text-lg">{{ selectedOrder!.reference }}</p>
            </div>
            <div class="flex items-center gap-3">
              <span
                v-if="statusStyle(selectedOrder!.status)"
                class="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
                :class="statusStyle(selectedOrder!.status)!.classes"
              >
                {{ statusStyle(selectedOrder!.status)!.label }}
              </span>
              <button
                @click="selectedOrder = null"
                class="text-cave-400 hover:text-white text-xl bg-transparent border-none
                       cursor-pointer transition-colors leading-none"
              >✕</button>
            </div>
          </div>

          <div class="p-6">
            <!-- Infos générales -->
            <div class="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-cave-100">
              <div>
                <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1">Date</p>
                <p class="text-cave-700 text-sm font-medium">{{ selectedOrder!.date }}</p>
              </div>
              <div>
                <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1">Paiement</p>
                <p class="text-cave-700 text-sm font-medium">{{ selectedOrder!.paymentMethod }}</p>
              </div>
              <div>
                <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1">Livraison</p>
                <p class="text-cave-700 text-sm font-medium">{{ selectedOrder!.deliveryDate || 'En cours' }}</p>
              </div>
            </div>

            <!-- Adresse -->
            <div class="mb-6 pb-6 border-b border-cave-100">
              <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-2">Adresse de livraison</p>
              <p class="text-cave-700 text-sm leading-relaxed">{{ selectedOrder!.address }}</p>
            </div>

            <!-- Articles -->
            <div class="mb-6 pb-6 border-b border-cave-100">
              <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-3">Articles commandés</p>
              <div class="flex flex-col gap-3">
                <div
                  v-for="item in selectedOrder!.items"
                  :key="item.id"
                  class="flex items-center gap-3"
                >
                  <img :src="item.image" :alt="item.name"
                       class="w-12 h-12 rounded-lg object-cover border border-cave-100 shrink-0" />
                  <div class="flex-1 min-w-0">
                    <p class="text-cave-800 text-sm font-medium truncate">{{ item.name }}</p>
                    <p class="text-cave-400 text-xs">{{ item.detail }}</p>
                  </div>
                  <div class="text-right shrink-0">
                    <p class="text-cave-700 text-sm font-semibold">
                      {{ formatPrice(item.price) }} FCFA
                    </p>
                    <p class="text-cave-400 text-xs">Qté : {{ item.qty }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Récapitulatif prix -->
            <div class="bg-cave-50 rounded-xl p-4 mb-6">
              <div class="flex justify-between text-sm text-cave-600 mb-2">
                <span>Sous-total</span>
                <span>{{ formatPrice(selectedOrder!.subtotal) }} FCFA</span>
              </div>
              <div class="flex justify-between text-sm text-cave-600 mb-2">
                <span>Livraison</span>
                <span :class="selectedOrder!.deliveryCost === 0 ? 'text-emerald-600 font-medium' : ''">
                  {{ selectedOrder!.deliveryCost === 0 ? 'Gratuite' : formatPrice(selectedOrder!.deliveryCost) + ' FCFA' }}
                </span>
              </div>
              <div v-if="selectedOrder!.discount"
                   class="flex justify-between text-sm text-emerald-600 mb-2">
                <span>Réduction</span>
                <span>-{{ formatPrice(selectedOrder!.discount) }} FCFA</span>
              </div>
              <div class="flex justify-between font-bold text-cave-800 text-base
                          pt-3 border-t border-cave-200 mt-2">
                <span class="font-serif">Total</span>
                <span>{{ formatPrice(selectedOrder!.total) }} FCFA</span>
              </div>
            </div>

            <!-- Actions modal -->
            <div class="flex gap-3">
              <button
                v-if="selectedOrder!.status === 'livre'"
                @click="reorder(selectedOrder!); selectedOrder = null"
                class="flex-1 bg-gold-400 hover:bg-gold-300 text-cave-800 font-bold
                       text-xs tracking-widest uppercase py-3 rounded-lg border-none
                       cursor-pointer transition-colors duration-200"
              >
                ↻ Recommander
              </button>
              <button
                v-if="selectedOrder!.status === 'en_attente'"
                @click="cancelOrder(selectedOrder!.id); selectedOrder = null"
                class="flex-1 border border-red-200 text-red-500 hover:bg-red-50 font-bold
                       text-xs tracking-widest uppercase py-3 rounded-lg bg-transparent
                       cursor-pointer transition-colors duration-200"
              >
                Annuler la commande
              </button>
              <button
                @click="selectedOrder = null"
                class="flex-1 bg-cave-100 hover:bg-cave-200 text-cave-700 font-medium
                       text-xs tracking-widest uppercase py-3 rounded-lg border-none
                       cursor-pointer transition-colors duration-200"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
// 🔌 import { orderService } from '@/services/api'

defineOptions({ name: 'OrdersView' })

const router    = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const activeStatus   = ref('toutes')
const searchQuery    = ref('')

interface Order {
  id: number
  reference: string
  status: string
  date: string
  deliveryDate: string | null
  paymentMethod: string
  total: number
  subtotal: number
  deliveryCost: number
  discount: number
  address: string
  items: Array<{ id: number; name: string; detail: string; price: number; qty: number; image: string }>
}

const selectedOrder  = ref<Order | null>(null)

// ── Navigation compte ─────────────────────────────────────────
const accountNav = [
  { to: '/account',           icon: '👤', label: 'Mon Profil'    },
  { to: '/account/orders',    icon: '📦', label: 'Commandes'     },
  { to: '/favoris',           icon: '❤️', label: 'Favoris'       },
  { to: '/account/addresses', icon: '📍', label: 'Adresses'      },
]

// ── Statuts ───────────────────────────────────────────────────
const statusFilters = [
  { key: 'toutes',        label: 'Toutes',       count: 5, color: '#888780' },
  { key: 'en_attente',    label: 'En attente',   count: 1, color: '#BA7517' },
  { key: 'confirmee',     label: 'Confirmée',    count: 1, color: '#378ADD' },
  { key: 'en_livraison',  label: 'En livraison', count: 1, color: '#8B2020' },
  { key: 'livre',         label: 'Livrée',       count: 2, color: '#1D9E75' },
]

function statusStyle(status: string) {
  const map: Record<string, { classes: string; dot: string; label: string }> = {
    en_attente:   { classes: 'bg-amber-50 text-amber-700',   dot: 'bg-amber-500',   label: 'En attente'   },
    confirmee:    { classes: 'bg-blue-50 text-blue-700',     dot: 'bg-blue-500',    label: 'Confirmée'    },
    en_preparation:{ classes: 'bg-orange-50 text-orange-700',dot: 'bg-orange-500',  label: 'Préparation'  },
    en_livraison: { classes: 'bg-red-50 text-wine',          dot: 'bg-wine',        label: 'En livraison' },
    livre:        { classes: 'bg-emerald-50 text-emerald-700',dot: 'bg-emerald-500',label: 'Livrée'       },
    annulee:      { classes: 'bg-cave-100 text-cave-500',    dot: 'bg-cave-400',    label: 'Annulée'      },
  }
  return map[status] || map.annulee
}

// ── Progression livraison ─────────────────────────────────────
const deliverySteps = [
  { key: 'confirmee',     icon: '✓', label: 'Confirmée'    },
  { key: 'en_preparation',icon: '📦', label: 'Préparation'  },
  { key: 'en_livraison',  icon: '🚚', label: 'En route'     },
  { key: 'livre',         icon: '🏠', label: 'Livrée'       },
]
const stepOrder = ['confirmee', 'en_preparation', 'en_livraison', 'livre']

function isStepDone(status: string, stepKey: string) {
  const statusIdx = stepOrder.indexOf(status)
  const stepIdx   = stepOrder.indexOf(stepKey)
  return stepIdx < statusIdx
}
function isStepCurrent(status: string, stepKey: string) {
  return status === stepKey
}
function progressPct(status: string) {
  const idx = stepOrder.indexOf(status)
  return idx < 0 ? 0 : ((idx) / (stepOrder.length - 1)) * 100
}

// ── Données Mock ──────────────────────────────────────────────
// 🔌 Remplacer par : const { data } = await orderService.getAll()
const allOrders = ref([
  {
    id: 1001, reference: '#EDV-2025-1001', status: 'livre',
    date: '12 Jan 2025', deliveryDate: '14 Jan 2025',
    paymentMethod: 'MTN Money', total: 123000, subtotal: 123000, deliveryCost: 0, discount: 0,
    address: 'Bastos, Yaoundé · Rue des Ministères · Bâtiment C, 3ème étage',
    items: [
      { id: 1, name: 'Château Margaux Premier Cru', detail: '2018 · 75cl', price: 85000, qty: 1, image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=100&q=70&auto=format&fit=crop' },
      { id: 4, name: 'Hennessy VS Cognac',           detail: '70cl',       price: 28000, qty: 1, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=100&q=70&auto=format&fit=crop' },
      { id: 10, name: 'Hendrick\'s Gin',             detail: '70cl',       price: 28000, qty: 0, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=70&auto=format&fit=crop' },
    ],
  },
  {
    id: 1002, reference: '#EDV-2025-1002', status: 'en_livraison',
    date: '20 Jan 2025', deliveryDate: null,
    paymentMethod: 'Orange Money', total: 62000, subtotal: 62000, deliveryCost: 0, discount: 0,
    address: 'Omnisport, Yaoundé · Avenue Kennedy · Résidence Les Palmiers',
    items: [
      { id: 2, name: 'Glenfiddich 18 ans Single Malt', detail: '70cl · 40%', price: 62000, qty: 1, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=100&q=70&auto=format&fit=crop' },
    ],
  },
  {
    id: 1003, reference: '#EDV-2025-1003', status: 'confirmee',
    date: '24 Jan 2025', deliveryDate: null,
    paymentMethod: 'Visa Card', total: 183000, subtotal: 193000, deliveryCost: 0, discount: 10000,
    address: 'Douala · Bonanjo · Immeuble des Affaires, 4ème étage',
    items: [
      { id: 6,  name: 'Dom Pérignon Vintage 2013', detail: '75cl',       price: 145000, qty: 1, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=100&q=70&auto=format&fit=crop' },
      { id: 13, name: 'Rémy Martin VSOP',          detail: '70cl',       price: 35000,  qty: 1, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=100&q=70&auto=format&fit=crop' },
      { id: 3,  name: 'Moët & Chandon Impérial',  detail: '75cl · Brut', price: 38000,  qty: 0, image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=100&q=70&auto=format&fit=crop' },
    ],
  },
  {
    id: 1004, reference: '#EDV-2025-1004', status: 'en_attente',
    date: '26 Jan 2025', deliveryDate: null,
    paymentMethod: 'MTN Money', total: 55000, subtotal: 55000, deliveryCost: 2500, discount: 0,
    address: 'Mvan, Yaoundé · Carrefour des Boulangeries',
    items: [
      { id: 7, name: 'Macallan 12 ans Sherry Oak', detail: '70cl · 43%', price: 55000, qty: 1, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=100&q=70&auto=format&fit=crop' },
    ],
  },
  {
    id: 1000, reference: '#EDV-2024-1000', status: 'livre',
    date: '15 Déc 2024', deliveryDate: '17 Déc 2024',
    paymentMethod: 'Orange Money', total: 76000, subtotal: 76000, deliveryCost: 0, discount: 0,
    address: 'Bastos, Yaoundé · Résidence La Colline',
    items: [
      { id: 5, name: 'Pouilly-Fumé Dagueneau', detail: '2020 · 75cl', price: 45000, qty: 1, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=70&auto=format&fit=crop' },
      { id: 10, name: 'Hendrick\'s Gin',        detail: '70cl',       price: 28000, qty: 1, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=70&auto=format&fit=crop' },
    ],
  },
])

// ── Filtres ───────────────────────────────────────────────────
const filteredOrders = computed(() => {
  let result = [...allOrders.value]
  if (activeStatus.value !== 'toutes')
    result = result.filter(o => o.status === activeStatus.value)
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(o =>
      o.reference.toLowerCase().includes(q) ||
      o.items.some(i => i.name.toLowerCase().includes(q))
    )
  }
  return result
})

// ── Actions ───────────────────────────────────────────────────
function openOrder(order: Order) { selectedOrder.value = order }

function reorder(order: Order) {
  order.items.forEach((item) => {
    cartStore.addItem({ ...item, id: item.id }, item.qty || 1)
  })
  router.push('/cart')
}

function cancelOrder(orderId: number) {
  if (!confirm('Confirmer l\'annulation de cette commande ?')) return
  const order = allOrders.value.find(o => o.id === orderId)
  if (order) {
    order.status = 'annulee'
    // 🔌 await orderService.cancel(orderId)
  }
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('fr-CM').format(n)
}
</script>