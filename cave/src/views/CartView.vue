<template>
  <!--
    CARTE CADEAU VIEW — Eau de Vie · Cave & Spiritueux
    Vue 3 Composition API + Tailwind
    Configurateur montant + personnalisation + preview live
    Livraison email ou physique
  -->
  <div class="min-h-screen font-sans bg-cave-900">

    <!-- ══ HERO ═══════════════════════════════════════════════ -->
    <section class="relative overflow-hidden bg-cave-800 border-b border-gold-400/10">
      <div class="absolute inset-0 opacity-[0.04]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22><path d=%22M40 0 L80 40 L40 80 L0 40 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221%22/></svg>')" />
      <div class="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div class="absolute bottom-0 left-0 w-64 h-64 bg-gold-400/3 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

      <div class="relative z-10 max-w-screen-xl mx-auto px-8 py-20 flex flex-wrap items-center gap-10 justify-between">
        <div>
          <p class="text-gold-400 text-[0.62rem] tracking-[0.32em] uppercase mb-3 flex items-center gap-2">
            <span class="w-8 h-px bg-gold-400/60 inline-block" />
            Idée cadeau parfaite
          </p>
          <h1 class="font-serif text-cave-50 leading-tight mb-4"
              style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(2rem,4vw,3.2rem)">
            La carte cadeau<br>
            <span class="text-gold-400">Eau de Vie</span>
          </h1>
          <p class="text-cave-300 text-[0.88rem] max-w-sm leading-relaxed">
            Offrez la liberté de choisir parmi plus de 500 références —
            vins, champagnes, spiritueux et coffrets.
          </p>
        </div>
        <!-- Chips montants rapides -->
        <div class="flex flex-wrap gap-3">
          <div v-for="item in heroChips" :key="item.amt"
               class="flex flex-col items-center bg-cave-700/50 border border-gold-400/20
                      rounded-xl px-5 py-4 cursor-pointer hover:border-gold-400/50
                      hover:bg-cave-700 transition-all duration-200"
               @click="selectAmount(item.amt)">
            <span class="font-serif text-gold-400 text-lg font-bold"
                  style="font-family:'Playfair Display',Georgia,serif">
              {{ formatPrice(item.amt) }}
            </span>
            <span class="text-cave-500 text-[0.6rem] tracking-wider uppercase mt-0.5">
              {{ item.label }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ CONFIGURATEUR + PREVIEW ════════════════════════════ -->
    <section class="max-w-screen-xl mx-auto px-8 py-16">
      <div class="grid lg:grid-cols-[1.15fr_1fr] gap-12 items-start">

        <!-- ── FORMULAIRE ─────────────────────────────────── -->
        <div class="space-y-7">

          <!-- ÉTAPE 1 — Montant -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-7">
            <h2 class="font-serif text-cave-100 text-xl font-semibold mb-6 flex items-center gap-3"
                style="font-family:'Playfair Display',Georgia,serif">
              <span class="w-7 h-7 rounded-full bg-gold-400 text-cave-900 text-[0.72rem]
                           font-bold flex items-center justify-center shrink-0">1</span>
              Choisissez le montant
            </h2>

            <div class="grid grid-cols-3 gap-3 mb-5">
              <button
                v-for="amt in presetAmounts" :key="amt"
                @click="selectAmount(amt)"
                class="py-3.5 rounded-xl border text-[0.82rem] font-semibold
                       transition-all duration-200 cursor-pointer"
                :class="form.amount === amt
                  ? 'bg-gold-400 border-gold-400 text-cave-900'
                  : 'bg-cave-700/40 border-cave-600/40 text-cave-300 hover:border-gold-400/40 hover:text-gold-400'"
              >
                {{ formatPrice(amt) }}
              </button>
            </div>

            <div>
              <label class="block text-cave-500 text-[0.68rem] tracking-[0.14em] uppercase mb-2">
                Montant libre (min. 10 000 FCFA)
              </label>
              <div class="relative">
                <input
                  v-model.number="customAmount"
                  type="number" min="10000" step="5000"
                  placeholder="Ex : 75 000"
                  @input="onCustomAmount"
                  class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                         pl-4 pr-16 py-3.5 outline-none placeholder:text-cave-600
                         transition-all duration-200 border-cave-600/60 focus:border-gold-400"
                />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-cave-500 text-[0.7rem] uppercase tracking-wider">
                  FCFA
                </span>
              </div>
              <p v-if="customAmount && customAmount < 10000" class="text-red-400 text-[0.7rem] mt-1.5">
                ✗ Montant minimum : 10 000 FCFA
              </p>
            </div>
          </div>

          <!-- ÉTAPE 2 — Personnalisation -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-7">
            <h2 class="font-serif text-cave-100 text-xl font-semibold mb-6 flex items-center gap-3"
                style="font-family:'Playfair Display',Georgia,serif">
              <span class="w-7 h-7 rounded-full bg-gold-400 text-cave-900 text-[0.72rem]
                           font-bold flex items-center justify-center shrink-0">2</span>
              Personnalisez la carte
            </h2>

            <!-- Thème -->
            <div class="mb-6">
              <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase mb-3 font-medium">
                Thème visuel
              </label>
              <div class="flex gap-3 flex-wrap">
                <button
                  v-for="theme in themes" :key="theme.key"
                  @click="form.theme = theme.key"
                  class="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[0.76rem]
                         transition-all duration-200 cursor-pointer"
                  :class="form.theme === theme.key
                    ? 'border-gold-400 bg-gold-400/15 text-gold-300'
                    : 'border-cave-600/50 bg-cave-700/30 text-cave-400 hover:border-cave-500'"
                >
                  <span>{{ theme.icon }}</span> {{ theme.label }}
                </button>
              </div>
            </div>

            <!-- De la part de -->
            <div class="mb-4">
              <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase mb-2 font-medium">
                De la part de
              </label>
              <input
                v-model="form.from"
                type="text" maxlength="40"
                placeholder="Votre prénom ou nom"
                class="w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100
                       text-[0.84rem] px-4 py-3.5 outline-none placeholder:text-cave-600
                       focus:border-gold-400 hover:border-cave-500 transition-all duration-200"
              />
            </div>

            <!-- Pour -->
            <div class="mb-4">
              <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase mb-2 font-medium">
                Pour (destinataire)
              </label>
              <input
                v-model="form.to"
                type="text" maxlength="40"
                placeholder="Prénom du bénéficiaire"
                class="w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100
                       text-[0.84rem] px-4 py-3.5 outline-none placeholder:text-cave-600
                       focus:border-gold-400 hover:border-cave-500 transition-all duration-200"
              />
            </div>

            <!-- Message -->
            <div>
              <div class="flex justify-between items-center mb-2">
                <label class="text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase font-medium">
                  Message personnel
                </label>
                <span class="text-cave-600 text-[0.68rem]">{{ form.message.length }}/120</span>
              </div>
              <textarea
                v-model="form.message"
                maxlength="120"
                rows="3"
                placeholder="Avec toute mon affection pour cette occasion spéciale…"
                class="w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100
                       text-[0.84rem] px-4 py-3.5 outline-none placeholder:text-cave-600
                       focus:border-gold-400 hover:border-cave-500 transition-all duration-200
                       resize-none leading-relaxed"
              />
            </div>
          </div>

          <!-- ÉTAPE 3 — Livraison -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-7">
            <h2 class="font-serif text-cave-100 text-xl font-semibold mb-6 flex items-center gap-3"
                style="font-family:'Playfair Display',Georgia,serif">
              <span class="w-7 h-7 rounded-full bg-gold-400 text-cave-900 text-[0.72rem]
                           font-bold flex items-center justify-center shrink-0">3</span>
              Mode de livraison
            </h2>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <button
                v-for="mode in deliveryModes" :key="mode.key"
                @click="form.delivery = mode.key"
                class="flex flex-col gap-2 p-5 rounded-xl border text-left
                       transition-all duration-200 cursor-pointer"
                :class="form.delivery === mode.key
                  ? 'border-gold-400 bg-gold-400/8'
                  : 'border-cave-600/50 bg-cave-700/30 hover:border-cave-500'"
              >
                <span class="text-2xl">{{ mode.icon }}</span>
                <span class="text-cave-100 text-[0.84rem] font-semibold">{{ mode.label }}</span>
                <span class="text-cave-500 text-[0.72rem] leading-snug">{{ mode.desc }}</span>
                <span v-if="mode.free"
                      class="text-emerald-400 text-[0.65rem] font-semibold tracking-wide uppercase mt-1">
                  ✓ Gratuit
                </span>
                <span v-else class="text-cave-400 text-[0.68rem] mt-1">
                  {{ mode.price }}
                </span>
              </button>
            </div>

            <!-- Email destinataire (si email) -->
            <Transition
              enter-active-class="transition-all duration-200 ease-out"
              enter-from-class="opacity-0 -translate-y-1"
              enter-to-class="opacity-100 translate-y-0"
            >
              <div v-if="form.delivery === 'email'">
                <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase mb-2 font-medium">
                  Email du destinataire
                </label>
                <div class="relative">
                  <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <input
                    v-model="form.recipientEmail"
                    type="email"
                    placeholder="destinataire@email.com"
                    class="w-full bg-cave-700/50 border rounded text-cave-100 text-[0.84rem]
                           pl-10 pr-4 py-3.5 outline-none placeholder:text-cave-600
                           transition-all duration-200"
                    :class="errors.recipientEmail
                      ? 'border-red-500/60 focus:border-red-400'
                      : 'border-cave-600/60 focus:border-gold-400'"
                  />
                </div>
                <p v-if="errors.recipientEmail" class="text-red-400 text-[0.7rem] mt-1.5">
                  ✗ {{ errors.recipientEmail }}
                </p>
              </div>
            </Transition>

            <!-- Date d'envoi planifié -->
            <div class="mt-5">
              <label class="block text-cave-400 text-[0.72rem] tracking-[0.14em] uppercase mb-2 font-medium">
                Date d'envoi
                <span class="text-cave-600 normal-case tracking-normal ml-1">(laisser vide = immédiat)</span>
              </label>
              <input
                v-model="form.sendDate"
                type="date"
                :min="today"
                class="w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-300
                       text-[0.84rem] px-4 py-3.5 outline-none
                       focus:border-gold-400 hover:border-cave-500 transition-all duration-200
                       [color-scheme:dark]"
              />
            </div>
          </div>

          <!-- Erreur globale -->
          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
          >
            <div v-if="globalError"
                 class="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-4
                        text-red-400 text-[0.8rem] flex items-center gap-2">
              <span>✗</span> {{ globalError }}
            </div>
          </Transition>

          <!-- Récapitulatif prix + CTA -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/20 p-7">
            <div class="flex items-center justify-between mb-2">
              <span class="text-cave-400 text-[0.8rem]">Valeur de la carte</span>
              <span class="font-serif text-cave-100 text-lg font-bold"
                    style="font-family:'Playfair Display',Georgia,serif">
                {{ form.amount ? formatPrice(form.amount) : '— FCFA' }}
              </span>
            </div>
            <div class="flex items-center justify-between mb-5 pb-5 border-b border-cave-700/60">
              <span class="text-cave-400 text-[0.8rem]">Livraison</span>
              <span class="text-emerald-400 text-[0.8rem] font-semibold">
                {{ form.delivery === 'physical' ? '2 500 FCFA' : 'Gratuite' }}
              </span>
            </div>
            <div class="flex items-center justify-between mb-6">
              <span class="text-cave-300 text-[0.88rem] font-semibold">Total</span>
              <span class="font-serif text-gold-400 text-2xl font-bold"
                    style="font-family:'Playfair Display',Georgia,serif">
                {{ totalDisplay }}
              </span>
            </div>
            <button
              @click="handleOrder"
              :disabled="isOrdering || !form.amount || (customAmount > 0 && customAmount < 10000)"
              class="w-full bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                     text-[0.84rem] tracking-[0.12em] uppercase py-4 rounded-xl
                     border-none cursor-pointer transition-all duration-200
                     disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              <span v-if="!isOrdering" class="flex items-center gap-2">
                Commander la carte cadeau
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                     class="group-hover:translate-x-0.5 transition-transform duration-200">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </span>
              <span v-else class="flex items-center gap-2">
                <svg class="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Traitement en cours…
              </span>
            </button>
          </div>
        </div>

        <!-- ── PREVIEW LIVE ────────────────────────────────── -->
        <div class="lg:sticky lg:top-24">
          <p class="text-cave-500 text-[0.68rem] tracking-[0.18em] uppercase mb-4 flex items-center gap-2">
            <span class="w-5 h-px bg-cave-600 inline-block" />
            Aperçu en temps réel
          </p>

          <!-- Carte preview -->
          <div
            class="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)]
                   border border-white/5 transition-all duration-500"
            :style="cardStyle"
          >
            <!-- Fond thème -->
            <div class="relative h-52 overflow-hidden">
              <img v-if="activeTheme" :src="activeTheme.bgImage" alt=""
                   class="absolute inset-0 w-full h-full object-cover" />
              <div v-if="activeTheme" class="absolute inset-0" :class="activeTheme.overlay" />
              <div class="absolute inset-0 opacity-[0.06]"
                   style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/><feColorMatrix type=%22saturate%22 values=%220%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22/></svg>')" />

              <!-- Logo sur la carte -->
              <div class="absolute top-6 left-6">
                <p class="font-serif text-gold-400 tracking-[0.22em] text-xl font-bold"
                   style="font-family:'Playfair Display',Georgia,serif;text-shadow:0 2px 12px rgba(0,0,0,0.8)">
                  EAU DE VIE
                </p>
                <p class="text-cave-400 text-[0.52rem] tracking-[0.28em] uppercase mt-0.5">
                  Cave &amp; Spiritueux
                </p>
              </div>

              <!-- Montant central -->
              <div class="absolute inset-0 flex items-center justify-center">
                <p class="font-serif font-bold text-gold-300 text-center"
                   style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(1.8rem,4vw,2.8rem);text-shadow:0 4px 24px rgba(0,0,0,0.8)">
                  {{ form.amount ? formatPrice(form.amount) : '— FCFA' }}
                </p>
              </div>

              <!-- Thème icône décoratif -->
              <div v-if="activeTheme" class="absolute bottom-4 right-5 text-4xl opacity-30">
                {{ activeTheme.icon }}
              </div>
            </div>

            <!-- Corps de la carte -->
            <div class="bg-cave-800 px-6 py-5">
              <div class="flex justify-between items-start mb-4">
                <div>
                  <p class="text-cave-500 text-[0.6rem] tracking-[0.16em] uppercase mb-0.5">Pour</p>
                  <p class="text-cave-100 text-[0.94rem] font-semibold"
                     style="font-family:'Playfair Display',Georgia,serif">
                    {{ form.to || 'Destinataire' }}
                  </p>
                </div>
                <div class="text-right">
                  <p class="text-cave-500 text-[0.6rem] tracking-[0.16em] uppercase mb-0.5">De la part de</p>
                  <p class="text-cave-300 text-[0.84rem]">{{ form.from || 'Expéditeur' }}</p>
                </div>
              </div>

              <!-- Message -->
              <div class="bg-cave-700/50 border border-cave-600/30 rounded-lg px-4 py-3 mb-4 min-h-[56px]">
                <p class="text-cave-300 text-[0.78rem] leading-relaxed italic">
                  {{ form.message || 'Votre message apparaîtra ici…' }}
                </p>
              </div>

              <!-- Footer carte -->
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-cave-600 text-[0.6rem] tracking-wider uppercase mb-0.5">Valable 12 mois</p>
                  <p class="text-cave-500 text-[0.65rem]">sur eaudevie-cave.cm</p>
                </div>
                <!-- Code fictif -->
                <div class="bg-cave-900/60 border border-gold-400/20 rounded-lg px-3 py-1.5 text-center">
                  <p class="text-cave-500 text-[0.55rem] tracking-widest uppercase mb-0.5">Code</p>
                  <p class="font-mono text-gold-400 text-[0.76rem] tracking-[0.2em] font-bold">
                    EDV-XXXX-XXXX
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Infos rassurantes -->
          <div class="mt-6 space-y-3">
            <div v-for="info in trustPoints" :key="info.text"
                 class="flex items-center gap-3 text-cave-400 text-[0.76rem]">
              <span class="text-gold-400 text-[0.8rem] shrink-0">{{ info.icon }}</span>
              {{ info.text }}
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ══ FAQ RAPIDE ══════════════════════════════════════════ -->
    <section class="max-w-screen-xl mx-auto px-8 pb-20">
      <div class="border-t border-cave-700/40 pt-14">
        <h2 class="font-serif text-cave-200 text-2xl font-semibold mb-8 text-center"
            style="font-family:'Playfair Display',Georgia,serif">
          Questions fréquentes
        </h2>
        <div class="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <div v-for="faq in faqs" :key="faq.q"
               class="bg-cave-800 border border-cave-700/50 rounded-xl p-5
                      hover:border-gold-400/20 transition-colors duration-200">
            <p class="text-cave-100 text-[0.84rem] font-semibold mb-2 flex items-start gap-2">
              <span class="text-gold-400 shrink-0">✦</span> {{ faq.q }}
            </p>
            <p class="text-cave-500 text-[0.76rem] leading-relaxed pl-5">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Toast succès -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-3"
    >
      <div v-if="successMsg"
           class="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
                  bg-emerald-900/90 border border-emerald-500/40 rounded-full
                  px-7 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]
                  text-emerald-300 text-[0.82rem] flex items-center gap-3 whitespace-nowrap">
        <span class="text-emerald-400 text-lg">✓</span>
        {{ successMsg }}
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
// import { useCartStore } from '@/stores/cart'
// import { useRouter } from 'vue-router'

defineOptions({ name: 'CarteView' })

// const cartStore = useCartStore()
// const router = useRouter()

const isOrdering  = ref(false)
const globalError = ref('')
const successMsg  = ref('')

const today = new Date().toISOString().split('T')[0]

const form = reactive({
  amount:         0,
  theme:          'classic',
  from:           '',
  to:             '',
  message:        '',
  delivery:       'email',
  recipientEmail: '',
  sendDate:       '',
})

const errors = reactive({
  recipientEmail: '',
})

const customAmount = ref<number>(0)

const presetAmounts = [10000, 25000, 50000, 75000, 100000, 150000]

const heroChips = [
  { amt: 25000,  label: 'Découverte' },
  { amt: 50000,  label: 'Plaisir' },
  { amt: 100000, label: 'Prestige' },
]

const themes = [
  {
    key:     'classic',
    label:   'Classique',
    icon:    '🍷',
    bgImage: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80&auto=format&fit=crop',
    overlay: 'bg-gradient-to-br from-cave-900/75 via-cave-900/50 to-cave-800/40',
  },
  {
    key:     'champagne',
    label:   'Champagne',
    icon:    '🥂',
    bgImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop',
    overlay: 'bg-gradient-to-br from-cave-900/70 via-cave-900/40 to-cave-800/30',
  },
  {
    key:     'whisky',
    label:   'Whisky',
    icon:    '🥃',
    bgImage: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80&auto=format&fit=crop',
    overlay: 'bg-gradient-to-br from-cave-900/80 via-cave-900/55 to-cave-800/40',
  },
  {
    key:     'cave',
    label:   'Cave',
    icon:    '🪨',
    bgImage: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80&auto=format&fit=crop',
    overlay: 'bg-gradient-to-br from-cave-900/80 via-cave-900/60 to-cave-800/40',
  },
]

const deliveryModes = [
  {
    key:   'email',
    label: 'Envoi par e-mail',
    icon:  '📧',
    desc:  'Reçue en quelques minutes dans la boîte mail du destinataire.',
    free:  true,
    price: '',
  },
  {
    key:   'physical',
    label: 'Carte physique',
    icon:  '📬',
    desc:  'Imprimée sur papier premium, livrée sous 48h à Yaoundé/Douala.',
    free:  false,
    price: '+ 2 500 FCFA',
  },
]

const trustPoints = [
  { icon: '🔒', text: 'Paiement 100% sécurisé (MTN, Orange, Visa)' },
  { icon: '📅', text: 'Valable 12 mois sur toute la boutique' },
  { icon: '🔄', text: 'Utilisable en une ou plusieurs fois' },
  { icon: '🎁', text: 'Non remboursable, non échangeable contre espèces' },
]

const faqs = [
  {
    q: 'Comment utiliser la carte cadeau ?',
    a: 'Un code unique est envoyé au destinataire. Il le saisit lors du paiement sur notre site pour déduire le montant.',
  },
  {
    q: 'Peut-on l\'utiliser en plusieurs fois ?',
    a: 'Oui, le solde restant est conservé et utilisable lors d\'une prochaine commande.',
  },
  {
    q: 'La carte est-elle nominative ?',
    a: 'Non, elle est transférable librement. Toute personne disposant du code peut l\'utiliser.',
  },
  {
    q: 'Quelle est la durée de validité ?',
    a: '12 mois à compter de la date d\'achat. Passé ce délai, le solde est perdu.',
  },
]

const activeTheme = computed(() =>
  themes.find(t => t.key === form.theme) ?? themes[0]
)

const cardStyle = computed(() => {
  const themeMap: Record<string, string> = {
    classic:   'box-shadow: 0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,169,110,0.1)',
    champagne: 'box-shadow: 0 24px 60px rgba(201,169,110,0.15), 0 0 0 1px rgba(201,169,110,0.15)',
    whisky:    'box-shadow: 0 24px 60px rgba(180,100,30,0.2), 0 0 0 1px rgba(201,169,110,0.1)',
    cave:      'box-shadow: 0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,169,110,0.08)',
  }
  return themeMap[form.theme] ?? ''
})

const totalDisplay = computed(() => {
  if (!form.amount) return '— FCFA'
  const delivery = form.delivery === 'physical' ? 2500 : 0
  return formatPrice(form.amount + delivery)
})

function formatPrice(p: number): string {
  return new Intl.NumberFormat('fr-FR').format(p) + ' FCFA'
}

function selectAmount(amt: number) {
  form.amount   = amt
  customAmount.value = 0
}

function onCustomAmount() {
  if (customAmount.value >= 10000) {
    form.amount = customAmount.value
  }
}

function validate(): boolean {
  errors.recipientEmail = ''
  if (form.delivery === 'email' && !form.recipientEmail) {
    errors.recipientEmail = 'L\'e-mail du destinataire est requis pour l\'envoi par e-mail.'
    return false
  }
  if (form.delivery === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.recipientEmail)) {
    errors.recipientEmail = 'Adresse e-mail invalide.'
    return false
  }
  return true
}

let toastTimer: ReturnType<typeof setTimeout> | null = null
async function handleOrder() {
  globalError.value = ''
  if (!validate()) return
  if (!form.amount || form.amount < 10000) {
    globalError.value = 'Veuillez sélectionner ou saisir un montant valide.'
    return
  }

  isOrdering.value = true
  try {
    // 🟡 MOCK
    await new Promise(r => setTimeout(r, 1200))
    // 🔌 cartStore.addGiftCard({ ...form })
    // router.push('/checkout')

    successMsg.value = 'Carte cadeau ajoutée au panier !'
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (err) {
    globalError.value = err instanceof Error ? err.message : 'Une erreur est survenue.'
  } finally {
    isOrdering.value = false
  }
}
</script>