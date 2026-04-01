<template>
  <div class="bg-cave-50 font-sans min-h-screen">

    <!-- ══════════════════════════════════════════════════════
         HEADER
    ══════════════════════════════════════════════════════ -->
    <div class="bg-cave-800 px-8 py-10 relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1400&q=40&auto=format&fit=crop"
        alt=""
        class="absolute inset-0 w-full h-full object-cover opacity-10"
      />
      <div class="relative z-10 max-w-screen-xl mx-auto">
        <nav class="flex items-center gap-2 text-cave-400 text-xs tracking-widest uppercase mb-6">
          <router-link to="/" class="hover:text-gold-400 transition-colors no-underline">Accueil</router-link>
          <span class="opacity-30">/</span>
          <span class="text-gold-400">Mon Compte</span>
        </nav>

        <div class="flex items-center gap-6 flex-wrap">
          <!-- Avatar -->
          <div class="relative">
            <div class="w-20 h-20 rounded-full bg-gold-400/20 border-2 border-gold-400/40
                        flex items-center justify-center font-serif text-gold-400
                        text-3xl font-bold">
              {{ authStore.userInitials }}
            </div>
            <div class="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 rounded-full
                        border-2 border-cave-800" />
          </div>

          <!-- Infos utilisateur -->
          <div class="flex-1">
            <p class="text-gold-400 text-xs tracking-[0.2em] uppercase mb-1">Bienvenue</p>
            <h1 class="font-serif text-white text-3xl font-bold mb-1">
              {{ authStore.userName }}
            </h1>
            <p class="text-cave-400 text-sm">
              {{ authStore.user?.email }}
              <span class="mx-2 opacity-30">·</span>
              <span class="text-gold-400">Client fidèle</span>
            </p>
          </div>

          <!-- Stats rapides -->
          <div class="hidden lg:flex gap-6">
            <div
              v-for="stat in accountStats"
              :key="stat.label"
              class="text-center border-r border-cave-600 last:border-0 pr-6 last:pr-0"
            >
              <p class="font-serif text-gold-400 text-2xl font-bold">{{ stat.value }}</p>
              <p class="text-cave-400 text-xs tracking-widest uppercase mt-0.5">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════
         CORPS — sidebar nav + contenu
    ══════════════════════════════════════════════════════ -->
    <div class="max-w-screen-xl mx-auto px-8 py-8">
      <div class="flex gap-8 items-start">

        <!-- ── SIDEBAR NAV ──────────────────────────────── -->
        <aside class="hidden lg:block w-56 shrink-0 sticky top-24">
          <div class="bg-white border border-cave-100 rounded-xl overflow-hidden">
            <nav class="py-2">
              <button
                v-for="item in navItems"
                :key="item.key"
                @click="activeSection = item.key"
                class="w-full flex items-center gap-3 px-5 py-3 text-sm text-left
                       transition-colors duration-150 border-none cursor-pointer"
                :class="activeSection === item.key
                  ? 'bg-gold-400/8 text-gold-600 font-medium border-r-2 border-gold-400'
                  : 'text-cave-600 hover:bg-cave-50 hover:text-cave-800 bg-transparent'"
              >
                <span class="text-base">{{ item.icon }}</span>
                {{ item.label }}
              </button>
            </nav>

            <!-- Déconnexion -->
            <div class="border-t border-cave-100 p-2">
              <button
                @click="handleLogout"
                class="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-red-500
                       hover:bg-red-50 transition-colors duration-150 rounded-lg
                       border-none cursor-pointer bg-transparent"
              >
                <span>🚪</span> Déconnexion
              </button>
            </div>
          </div>
        </aside>

        <!-- ── CONTENU PRINCIPAL ────────────────────────── -->
        <div class="flex-1 min-w-0">

          <!-- Onglets mobile -->
          <div class="flex gap-2 overflow-x-auto pb-2 mb-6 lg:hidden">
            <button
              v-for="item in navItems"
              :key="item.key"
              @click="activeSection = item.key"
              class="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs
                     tracking-widest uppercase font-medium border transition-all duration-200 cursor-pointer"
              :class="activeSection === item.key
                ? 'bg-cave-800 text-white border-cave-800'
                : 'border-cave-200 text-cave-500 bg-white'"
            >
              {{ item.icon }} {{ item.label }}
            </button>
          </div>

          <!-- ══════════════════════════════════════════════
               SECTION — Mon Profil
          ══════════════════════════════════════════════ -->
          <div v-if="activeSection === 'profil'">
            <div class="flex items-center justify-between mb-6">
              <h2 class="font-serif text-cave-800 text-xl font-bold">Mon Profil</h2>
              <button
                v-if="!editMode"
                @click="editMode = true"
                class="flex items-center gap-1.5 text-xs text-gold-600 hover:text-gold-500
                       tracking-widest uppercase border border-gold-400/40 hover:border-gold-400
                       px-4 py-2 rounded-lg bg-transparent cursor-pointer transition-all duration-150"
              >
                ✏️ Modifier
              </button>
            </div>

            <div class="bg-white border border-cave-100 rounded-xl p-6 mb-4">
              <div class="grid md:grid-cols-2 gap-5">
                <div v-for="field in profileFields" :key="field.key">
                  <label class="block text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1.5">
                    {{ field.label }}
                  </label>
                  <input
                    v-if="editMode"
                    v-model="profileForm[field.key]"
                    :type="field.type || 'text'"
                    :placeholder="field.placeholder"
                    class="w-full border border-cave-200 focus:border-gold-400 rounded-lg
                           text-cave-700 text-sm px-3 py-2.5 outline-none transition-colors"
                  />
                  <p v-else class="text-cave-700 text-sm font-medium py-2 border-b border-cave-50">
                    {{ profileForm[field.key] || '—' }}
                  </p>
                </div>
              </div>

              <!-- Boutons save/cancel -->
              <div v-if="editMode" class="flex gap-3 mt-5 pt-5 border-t border-cave-100">
                <button
                  @click="saveProfile"
                  class="bg-gold-400 hover:bg-gold-300 text-cave-800 font-bold
                         text-xs tracking-widest uppercase px-6 py-2.5 rounded-lg
                         border-none cursor-pointer transition-colors duration-200"
                >
                  ✓ Enregistrer
                </button>
                <button
                  @click="editMode = false"
                  class="bg-cave-100 hover:bg-cave-200 text-cave-600 font-medium
                         text-xs tracking-widest uppercase px-6 py-2.5 rounded-lg
                         border-none cursor-pointer transition-colors duration-200"
                >
                  Annuler
                </button>
              </div>
            </div>

            <!-- Changer mot de passe -->
            <div class="bg-white border border-cave-100 rounded-xl p-6">
              <h3 class="font-serif text-cave-800 text-base font-semibold mb-4">
                Changer le mot de passe
              </h3>
              <div class="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label class="block text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1.5">
                    Mot de passe actuel
                  </label>
                  <input
                    v-model="pwdForm.current"
                    type="password"
                    placeholder="••••••••"
                    class="w-full border border-cave-200 focus:border-gold-400 rounded-lg
                           text-cave-700 text-sm px-3 py-2.5 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label class="block text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1.5">
                    Nouveau mot de passe
                  </label>
                  <input
                    v-model="pwdForm.new"
                    type="password"
                    placeholder="••••••••"
                    class="w-full border border-cave-200 focus:border-gold-400 rounded-lg
                           text-cave-700 text-sm px-3 py-2.5 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label class="block text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1.5">
                    Confirmer
                  </label>
                  <input
                    v-model="pwdForm.confirm"
                    type="password"
                    placeholder="••••••••"
                    class="w-full border border-cave-200 focus:border-gold-400 rounded-lg
                           text-cave-700 text-sm px-3 py-2.5 outline-none transition-colors"
                  />
                </div>
              </div>
              <button
                @click="changePassword"
                class="bg-cave-800 hover:bg-cave-700 text-white font-bold
                       text-xs tracking-widest uppercase px-6 py-2.5 rounded-lg
                       border-none cursor-pointer transition-colors duration-200"
              >
                Mettre à jour
              </button>
            </div>
          </div>

          <!-- ══════════════════════════════════════════════
               SECTION — Commandes récentes
          ══════════════════════════════════════════════ -->
          <div v-else-if="activeSection === 'commandes'">
            <div class="flex items-center justify-between mb-6">
              <h2 class="font-serif text-cave-800 text-xl font-bold">Mes Commandes</h2>
              <router-link
                to="/account/orders"
                class="text-xs text-gold-600 hover:text-gold-500 tracking-widest uppercase
                       no-underline transition-colors"
              >
                Voir tout →
              </router-link>
            </div>

            <div class="flex flex-col gap-3">
              <div
                v-for="order in recentOrders"
                :key="order.id"
                class="bg-white border border-cave-100 hover:border-gold-400/30
                       rounded-xl p-4 transition-all duration-200
                       hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
              >
                <div class="flex items-center justify-between flex-wrap gap-3">
                  <div class="flex items-center gap-4">
                    <!-- Thumbnails -->
                    <div class="flex -space-x-2">
                      <img
                        v-for="(item, i) in order.items.slice(0, 2)"
                        :key="i"
                        :src="item.image"
                        :alt="item.name"
                        class="w-10 h-10 rounded-lg object-cover border-2 border-white"
                      />
                    </div>
                    <div>
                      <p class="text-cave-800 text-sm font-semibold font-mono">
                        {{ order.reference }}
                      </p>
                      <p class="text-cave-400 text-xs mt-0.5">
                        {{ order.date }} · {{ formatPrice(order.total) }} FCFA
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-3">
                    <span
                      class="text-xs font-semibold tracking-widest uppercase
                             px-3 py-1 rounded-full"
                      :class="statusStyle(order.status)"
                    >
                      {{ statusLabel(order.status) }}
                    </span>
                    <router-link
                      to="/account/orders"
                      class="text-xs text-gold-600 hover:text-gold-500 no-underline
                             transition-colors tracking-widest uppercase"
                    >
                      Détails →
                    </router-link>
                  </div>
                </div>
              </div>
            </div>

            <!-- Lien vers toutes commandes -->
            <div class="text-center mt-6">
              <router-link
                to="/account/orders"
                class="inline-flex items-center gap-2 border border-cave-200 text-cave-600
                       hover:border-gold-400 hover:text-gold-600 text-xs tracking-widest
                       uppercase px-6 py-3 rounded-lg no-underline transition-all duration-200"
              >
                Voir toutes mes commandes →
              </router-link>
            </div>
          </div>

          <!-- ══════════════════════════════════════════════
               SECTION — Adresses
          ══════════════════════════════════════════════ -->
          <div v-else-if="activeSection === 'adresses'">
            <div class="flex items-center justify-between mb-6">
              <h2 class="font-serif text-cave-800 text-xl font-bold">Mes Adresses</h2>
              <button
                @click="showAddressForm = !showAddressForm"
                class="flex items-center gap-1.5 text-xs bg-gold-400 hover:bg-gold-300
                       text-cave-800 font-bold tracking-widest uppercase px-4 py-2.5
                       rounded-lg border-none cursor-pointer transition-colors duration-200"
              >
                + Ajouter
              </button>
            </div>

            <!-- Formulaire ajout adresse -->
            <Transition
              enter-active-class="transition-all duration-200 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
            >
              <div v-if="showAddressForm"
                   class="bg-white border border-gold-400/30 rounded-xl p-5 mb-4">
                <h3 class="text-cave-700 text-sm font-semibold mb-4">Nouvelle adresse</h3>
                <div class="grid md:grid-cols-2 gap-3 mb-4">
                  <input v-model="newAddress.label" placeholder="Libellé (ex: Domicile)"
                         class="border border-cave-200 rounded-lg text-cave-700 text-sm px-3 py-2 outline-none focus:border-gold-400 transition-colors"/>
                  <input v-model="newAddress.city" placeholder="Ville"
                         class="border border-cave-200 rounded-lg text-cave-700 text-sm px-3 py-2 outline-none focus:border-gold-400 transition-colors"/>
                  <input v-model="newAddress.street" placeholder="Adresse complète" class="md:col-span-2 border border-cave-200 rounded-lg text-cave-700 text-sm px-3 py-2 outline-none focus:border-gold-400 transition-colors"/>
                  <input v-model="newAddress.phone" placeholder="Téléphone de contact"
                         class="border border-cave-200 rounded-lg text-cave-700 text-sm px-3 py-2 outline-none focus:border-gold-400 transition-colors"/>
                  <input v-model="newAddress.instructions" placeholder="Instructions (facultatif)"
                         class="border border-cave-200 rounded-lg text-cave-700 text-sm px-3 py-2 outline-none focus:border-gold-400 transition-colors"/>
                </div>
                <div class="flex gap-2">
                  <button @click="addAddress"
                          class="bg-gold-400 hover:bg-gold-300 text-cave-800 font-bold text-xs tracking-widest uppercase px-5 py-2 rounded-lg border-none cursor-pointer transition-colors">
                    Enregistrer
                  </button>
                  <button @click="showAddressForm = false"
                          class="bg-cave-100 text-cave-600 text-xs tracking-widest uppercase px-5 py-2 rounded-lg border-none cursor-pointer hover:bg-cave-200 transition-colors">
                    Annuler
                  </button>
                </div>
              </div>
            </Transition>

            <!-- Liste adresses -->
            <div class="grid md:grid-cols-2 gap-4">
              <div
                v-for="(addr, i) in addresses"
                :key="i"
                class="bg-white border rounded-xl p-5 relative group transition-all duration-200"
                :class="addr.default
                  ? 'border-gold-400/40 hover:border-gold-400'
                  : 'border-cave-100 hover:border-cave-200'"
              >
                <div v-if="addr.default"
                     class="absolute top-3 right-3 text-[0.6rem] bg-gold-400/10 text-gold-700
                            font-bold tracking-widest uppercase px-2 py-0.5 rounded-full">
                  Par défaut
                </div>
                <p class="text-cave-400 text-[0.62rem] tracking-widest uppercase mb-1">
                  {{ addr.label }}
                </p>
                <p class="text-cave-800 text-sm font-semibold mb-1">{{ addr.city }}</p>
                <p class="text-cave-500 text-sm mb-1">{{ addr.street }}</p>
                <p class="text-cave-400 text-xs">{{ addr.phone }}</p>

                <div class="flex gap-3 mt-4 pt-4 border-t border-cave-50
                            opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    v-if="!addr.default"
                    @click="setDefault(i)"
                    class="text-xs text-cave-500 hover:text-gold-600 bg-transparent
                           border-none cursor-pointer tracking-widest uppercase transition-colors"
                  >
                    Définir par défaut
                  </button>
                  <button
                    @click="deleteAddress(i)"
                    class="text-xs text-red-400 hover:text-red-600 bg-transparent
                           border-none cursor-pointer tracking-widest uppercase ml-auto transition-colors"
                  >
                    Supprimer
                  </button>
                </div>
              </div>

              <!-- Vide -->
              <div v-if="addresses.length === 0"
                   class="md:col-span-2 text-center py-10 text-cave-400 text-sm">
                Aucune adresse enregistrée.
              </div>
            </div>
          </div>

          <!-- ══════════════════════════════════════════════
               SECTION — Préférences
          ══════════════════════════════════════════════ -->
          <div v-else-if="activeSection === 'preferences'">
            <h2 class="font-serif text-cave-800 text-xl font-bold mb-6">Préférences</h2>

            <div class="bg-white border border-cave-100 rounded-xl divide-y divide-cave-50">
              <div
                v-for="pref in preferences"
                :key="pref.key"
                class="flex items-center justify-between px-5 py-4"
              >
                <div>
                  <p class="text-cave-700 text-sm font-medium">{{ pref.label }}</p>
                  <p class="text-cave-400 text-xs mt-0.5">{{ pref.desc }}</p>
                </div>
                <!-- Toggle switch -->
                <button
                  @click="pref.active = !pref.active"
                  class="relative w-10 h-5.5 rounded-full transition-colors duration-200
                         border-none cursor-pointer shrink-0"
                  :class="pref.active ? 'bg-gold-400' : 'bg-cave-200'"
                  style="height:22px;min-width:40px"
                >
                  <span
                    class="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm
                           transition-transform duration-200"
                    :class="pref.active ? 'translate-x-5 left-0.5' : 'left-0.5'"
                    style="top:3px"
                  />
                </button>
              </div>
            </div>

            <div class="mt-4 text-right">
              <button
                @click="savePreferences"
                class="bg-gold-400 hover:bg-gold-300 text-cave-800 font-bold
                       text-xs tracking-widest uppercase px-6 py-2.5 rounded-lg
                       border-none cursor-pointer transition-colors duration-200"
              >
                Enregistrer les préférences
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- Toast -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0"
    >
      <div v-if="toast.show"
           class="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-xl
                  text-white text-sm flex items-center gap-3"
           :class="toast.type === 'success' ? 'bg-emerald-700' : 'bg-red-700'">
        <span>{{ toast.type === 'success' ? '✓' : '✕' }}</span>
        {{ toast.message }}
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
// 🔌 import { userService } from '@/services/api'

defineOptions({ name: 'AccountView' })

const router    = useRouter()
const authStore = useAuthStore()

const activeSection   = ref('profil')
const editMode        = ref(false)
const showAddressForm = ref(false)

const toast = reactive({ show: false, message: '', type: 'success' as 'success' | 'error' })

function showToast(message: string, type: 'success' | 'error' = 'success') {
  toast.message = message
  toast.type    = type
  toast.show    = true
  setTimeout(() => { toast.show = false }, 3000)
}

// ── Nav items ─────────────────────────────────────────────────
const navItems = [
  { key: 'profil',      icon: '👤', label: 'Mon Profil'    },
  { key: 'commandes',   icon: '📦', label: 'Commandes'     },
  { key: 'adresses',    icon: '📍', label: 'Adresses'      },
  { key: 'preferences', icon: '⚙️', label: 'Préférences'   },
]

// ── Stats ─────────────────────────────────────────────────────
const accountStats = [
  { value: '5',         label: 'Commandes'   },
  { value: '3',         label: 'Favoris'     },
  { value: '2',         label: 'Adresses'    },
  { value: '2 ans',     label: 'Client depuis' },
]

// ── Profil ────────────────────────────────────────────────────
const profileForm = reactive<Record<string, string>>({
  name:  authStore.user?.name  || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
  city:  'Yaoundé',
  birthday: '',
})

const profileFields = [
  { key: 'name',     label: 'Nom complet',     placeholder: 'Jean Dupont',        type: 'text'  },
  { key: 'email',    label: 'Email',            placeholder: 'jean@example.cm',    type: 'email' },
  { key: 'phone',    label: 'Téléphone',        placeholder: '+237 6XX XXX XXX',   type: 'tel'   },
  { key: 'city',     label: 'Ville',            placeholder: 'Yaoundé',            type: 'text'  },
  { key: 'birthday', label: 'Date de naissance',placeholder: 'JJ/MM/AAAA',        type: 'date'  },
]

const pwdForm = reactive({ current: '', new: '', confirm: '' })

async function saveProfile() {
  // 🔌 await userService.updateProfile(profileForm)
  await new Promise(r => setTimeout(r, 500)) // mock
  editMode.value = false
  showToast('Profil mis à jour avec succès !')
}

async function changePassword() {
  if (pwdForm.new !== pwdForm.confirm) {
    showToast('Les mots de passe ne correspondent pas', 'error'); return
  }
  if (pwdForm.new.length < 6) {
    showToast('Le mot de passe doit faire au moins 6 caractères', 'error'); return
  }
  // 🔌 await userService.changePassword({ oldPassword: pwdForm.current, newPassword: pwdForm.new })
  await new Promise(r => setTimeout(r, 500))
  Object.assign(pwdForm, { current: '', new: '', confirm: '' })
  showToast('Mot de passe modifié !')
}

// ── Commandes récentes (mock) ─────────────────────────────────
// 🔌 Remplacer par : const { data } = await orderService.getAll()
const recentOrders = [
  { id: 1001, reference: '#EDV-2025-1001', status: 'livre',        date: '12 Jan 2025', total: 123000, items: [{ name: 'Château Margaux', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=80&q=60&auto=format&fit=crop' }, { name: 'Hennessy VS', image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=80&q=60&auto=format&fit=crop' }] },
  { id: 1002, reference: '#EDV-2025-1002', status: 'en_livraison', date: '20 Jan 2025', total: 62000,  items: [{ name: 'Glenfiddich 18', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=80&q=60&auto=format&fit=crop' }] },
  { id: 1003, reference: '#EDV-2025-1003', status: 'confirmee',    date: '24 Jan 2025', total: 183000, items: [{ name: 'Dom Pérignon', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=80&q=60&auto=format&fit=crop' }] },
]

function statusStyle(status: string) {
  const map: Record<string, string> = {
    en_attente:   'bg-amber-50 text-amber-700',
    confirmee:    'bg-blue-50 text-blue-700',
    en_livraison: 'bg-red-50 text-wine',
    livre:        'bg-emerald-50 text-emerald-700',
    annulee:      'bg-cave-100 text-cave-500',
  }
  return map[status] || 'bg-cave-100 text-cave-500'
}
function statusLabel(status: string) {
  const map: Record<string, string> = {
    en_attente: 'En attente', confirmee: 'Confirmée',
    en_livraison: 'En livraison', livre: 'Livrée', annulee: 'Annulée',
  }
  return map[status] || status
}

// ── Adresses ──────────────────────────────────────────────────
// 🔌 Remplacer par : const { data } = await userService.getAddresses()
const addresses = ref([
  { label: 'Domicile', city: 'Yaoundé', street: 'Bastos · Rue des Ministères · Bâtiment C, 3ème étage', phone: '+237 6XX XXX XXX', default: true },
  { label: 'Bureau',   city: 'Douala',  street: 'Bonanjo · Immeuble des Affaires, 4ème étage',           phone: '+237 6XX XXX XXX', default: false },
])

const newAddress = reactive({ label: '', city: '', street: '', phone: '', instructions: '' })

function addAddress() {
  if (!newAddress.label || !newAddress.city || !newAddress.street) {
    showToast('Veuillez remplir les champs obligatoires', 'error'); return
  }
  addresses.value.push({ ...newAddress, default: addresses.value.length === 0 })
  Object.assign(newAddress, { label: '', city: '', street: '', phone: '', instructions: '' })
  showAddressForm.value = false
  showToast('Adresse ajoutée !')
  // 🔌 await userService.addAddress(newAddress)
}

function setDefault(i: number) {
  addresses.value.forEach((a, idx) => { a.default = idx === i })
  showToast('Adresse par défaut mise à jour !')
}

function deleteAddress(i: number) {
  addresses.value.splice(i, 1)
  showToast('Adresse supprimée.')
  // 🔌 await userService.deleteAddress(id)
}

// ── Préférences ───────────────────────────────────────────────
const preferences = reactive([
  { key: 'newsletter',   label: 'Newsletter',           desc: 'Recevoir nos sélections et conseils par email', active: true  },
  { key: 'sms',          label: 'Notifications SMS',    desc: 'Alertes de livraison et promotions par SMS',     active: false },
  { key: 'promo_email',  label: 'Emails promotionnels', desc: 'Offres spéciales et ventes privées',             active: true  },
  { key: 'wish_alert',   label: 'Alerte wishlist',      desc: 'Notifier quand un favori est en promo',          active: true  },
])

function savePreferences() {
  // 🔌 await userService.updateProfile({ preferences })
  showToast('Préférences enregistrées !')
}

// ── Déconnexion ───────────────────────────────────────────────
async function handleLogout() {
  await authStore.logout()
  router.push('/')
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('fr-CM').format(n)
}
</script>