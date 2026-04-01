<template>
  <!--
    CONTACT VIEW — Eau de Vie · Cave & Spiritueux
    Vue 3 Composition API + Tailwind
    Split : formulaire gauche / infos + canaux droite
    Cohérent avec cave-* / gold-*
  -->
  <div class="min-h-screen font-sans bg-cave-900">

    <!-- ══ HERO ═══════════════════════════════════════════════ -->
    <section class="relative overflow-hidden bg-cave-800 border-b border-gold-400/10">
      <div class="absolute inset-0 opacity-[0.035]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22><path d=%22M40 4 L76 40 L40 76 L4 40 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221%22/></svg>')" />
      <div class="absolute top-0 right-0 w-96 h-96 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"
           style="background:radial-gradient(circle,rgba(201,169,110,0.06) 0%,transparent 70%)" />
      <div class="relative z-10 max-w-screen-xl mx-auto px-8 py-20">
        <p class="text-gold-400 text-[0.62rem] tracking-[0.32em] uppercase mb-3 flex items-center gap-2">
          <span class="w-8 h-px bg-gold-400/60 inline-block" />
          Nous joindre
        </p>
        <h1 class="font-serif text-cave-50 leading-tight mb-4"
            style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(2rem,4vw,3.2rem)">
          Une question, une commande,<br>
          <span class="text-gold-400">un conseil ?</span>
        </h1>
        <p class="text-cave-300 text-[0.88rem] max-w-lg leading-relaxed">
          Notre équipe répond du lundi au samedi de 8h à 20h, et le dimanche de 10h à 18h.
          Nous nous engageons à répondre en moins de 2h.
        </p>
      </div>
    </section>

    <!-- ══ CORPS ══════════════════════════════════════════════ -->
    <section class="max-w-screen-xl mx-auto px-8 py-16">
      <div class="grid lg:grid-cols-[1fr_400px] gap-12 items-start">

        <!-- ── FORMULAIRE ─────────────────────────────────── -->
        <div>
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-8 lg:p-10">

            <!-- Sélecteur de sujet -->
            <div class="flex flex-wrap gap-2 mb-8">
              <button
                v-for="subject in subjects" :key="subject.key"
                @click="form.subject = subject.key"
                class="flex items-center gap-2 px-4 py-2 rounded-xl border text-[0.74rem]
                       transition-all duration-200 cursor-pointer"
                :class="form.subject === subject.key
                  ? 'bg-gold-400/15 border-gold-400 text-gold-300 font-semibold'
                  : 'border-cave-600/50 bg-cave-700/30 text-cave-400 hover:border-cave-500 hover:text-cave-300'"
              >
                <span>{{ subject.icon }}</span> {{ subject.label }}
              </button>
            </div>

            <form @submit.prevent="handleSubmit" novalidate class="space-y-5">

              <!-- Prénom + Nom -->
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="field-label">Prénom *</label>
                  <input v-model="form.firstName" type="text" autocomplete="given-name"
                    placeholder="Jean"
                    class="field-input" :class="errors.firstName ? '!border-red-500/60' : ''" />
                  <p v-if="errors.firstName" class="field-error">✗ {{ errors.firstName }}</p>
                </div>
                <div>
                  <label class="field-label">Nom *</label>
                  <input v-model="form.lastName" type="text" autocomplete="family-name"
                    placeholder="Dupont"
                    class="field-input" :class="errors.lastName ? '!border-red-500/60' : ''" />
                  <p v-if="errors.lastName" class="field-error">✗ {{ errors.lastName }}</p>
                </div>
              </div>

              <!-- Email -->
              <div>
                <label class="field-label">Adresse e-mail *</label>
                <div class="relative">
                  <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <input v-model="form.email" type="email" autocomplete="email"
                    placeholder="votre@email.com"
                    class="field-input pl-10" :class="errors.email ? '!border-red-500/60' : ''" />
                </div>
                <p v-if="errors.email" class="field-error">✗ {{ errors.email }}</p>
              </div>

              <!-- Téléphone -->
              <div>
                <label class="field-label">
                  Téléphone <span class="text-cave-600 normal-case tracking-normal">(optionnel)</span>
                </label>
                <div class="relative">
                  <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </span>
                  <input v-model="form.phone" type="tel" autocomplete="tel"
                    placeholder="+237 6XX XXX XXX"
                    class="field-input pl-10" />
                </div>
              </div>

              <!-- Sujet libre si "autre" -->
              <Transition
                enter-active-class="transition-all duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0">
                <div v-if="form.subject === 'autre'">
                  <label class="field-label">Précisez le sujet *</label>
                  <input v-model="form.customSubject" type="text"
                    placeholder="Ex : Partenariat, presse…"
                    class="field-input" :class="errors.customSubject ? '!border-red-500/60' : ''" />
                  <p v-if="errors.customSubject" class="field-error">✗ {{ errors.customSubject }}</p>
                </div>
              </Transition>

              <!-- N° commande si SAV -->
              <Transition
                enter-active-class="transition-all duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0">
                <div v-if="form.subject === 'commande'">
                  <label class="field-label">
                    N° de commande <span class="text-cave-600 normal-case tracking-normal">(optionnel)</span>
                  </label>
                  <input v-model="form.orderRef" type="text"
                    placeholder="EDV-XXXXXXXX"
                    class="field-input font-mono tracking-widest" />
                </div>
              </Transition>

              <!-- Message -->
              <div>
                <div class="flex items-center justify-between mb-2">
                  <label class="field-label">Message *</label>
                  <span class="text-cave-600 text-[0.68rem]">{{ form.message.length }}/800</span>
                </div>
                <textarea v-model="form.message" rows="5" maxlength="800"
                  :placeholder="messagePlaceholder"
                  class="field-input resize-none leading-relaxed"
                  :class="errors.message ? '!border-red-500/60' : ''" />
                <p v-if="errors.message" class="field-error">✗ {{ errors.message }}</p>
              </div>

              <!-- Urgence -->
              <div>
                <label class="field-label">Urgence</label>
                <div class="flex gap-3">
                  <button v-for="u in urgencies" :key="u.key" type="button"
                    @click="form.urgency = u.key"
                    class="flex-1 py-2.5 rounded-xl border text-[0.74rem] transition-all duration-200 cursor-pointer"
                    :class="form.urgency === u.key ? u.activeClass
                      : 'border-cave-600/50 bg-cave-700/30 text-cave-400 hover:border-cave-500'">
                    {{ u.icon }} {{ u.label }}
                  </button>
                </div>
              </div>

              <!-- Erreur globale -->
              <Transition
                enter-active-class="transition-all duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0">
                <div v-if="globalError"
                     class="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-3.5
                            text-red-400 text-[0.78rem] flex items-center gap-2">
                  <span class="shrink-0">✗</span> {{ globalError }}
                </div>
              </Transition>

              <!-- Submit -->
              <button type="submit" :disabled="isSending"
                class="w-full bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                       text-[0.82rem] tracking-[0.14em] uppercase py-4 rounded-xl
                       border-none cursor-pointer transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2 group">
                <span v-if="!isSending" class="flex items-center gap-2">
                  Envoyer le message
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                       class="group-hover:translate-x-0.5 transition-transform duration-200">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </span>
                <span v-else class="flex items-center gap-2">
                  <svg class="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Envoi en cours…
                </span>
              </button>
            </form>
          </div>
        </div>

        <!-- ── COLONNE DROITE ─────────────────────────────── -->
        <div class="space-y-6">

          <!-- Canaux directs -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-6">
            <h3 class="font-serif text-cave-200 text-lg font-semibold mb-5"
                style="font-family:'Playfair Display',Georgia,serif">
              Contactez-nous directement
            </h3>
            <div class="space-y-3">
              <a v-for="channel in channels" :key="channel.label"
                 :href="channel.href"
                 class="flex items-start gap-4 p-4 rounded-xl border border-cave-700/40
                        bg-cave-700/20 hover:border-gold-400/30 hover:bg-cave-700/40
                        no-underline transition-all duration-200 group">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                     :class="channel.bgClass">{{ channel.icon }}</div>
                <div class="min-w-0 flex-1">
                  <p class="text-cave-400 text-[0.65rem] tracking-[0.14em] uppercase mb-0.5">{{ channel.label }}</p>
                  <p class="text-cave-100 text-[0.86rem] font-semibold group-hover:text-gold-400 transition-colors duration-200">
                    {{ channel.value }}
                  </p>
                  <p class="text-cave-500 text-[0.7rem] mt-0.5">{{ channel.desc }}</p>
                </div>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                     class="text-cave-600 group-hover:text-gold-400 shrink-0 mt-1.5 transition-colors duration-200">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Horaires -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-6">
            <h3 class="font-serif text-cave-200 text-base font-semibold mb-4 flex items-center gap-2"
                style="font-family:'Playfair Display',Georgia,serif">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gold-400 shrink-0">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              Horaires d'ouverture
            </h3>
            <div class="space-y-0">
              <div v-for="h in hours" :key="h.days"
                   class="flex items-center justify-between py-2.5 border-b border-cave-700/30 last:border-0">
                <div class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full shrink-0"
                        :class="h.isToday ? 'bg-emerald-400' : 'bg-cave-600'" />
                  <span class="text-cave-300 text-[0.8rem]"
                        :class="h.isToday ? 'font-semibold text-cave-100' : ''">
                    {{ h.days }}
                  </span>
                  <span v-if="h.isToday"
                        class="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400
                               text-[0.58rem] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded">
                    Aujourd'hui
                  </span>
                </div>
                <span class="text-cave-400 text-[0.8rem]">{{ h.time }}</span>
              </div>
            </div>
          </div>

          <!-- Zones de livraison -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-6">
            <h3 class="font-serif text-cave-200 text-base font-semibold mb-4 flex items-center gap-2"
                style="font-family:'Playfair Display',Georgia,serif">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gold-400 shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Zones de livraison
            </h3>
            <div class="space-y-3">
              <div v-for="zone in zones" :key="zone.city" class="flex items-start gap-3">
                <span class="text-gold-400 text-sm shrink-0 mt-0.5">✦</span>
                <div>
                  <p class="text-cave-200 text-[0.84rem] font-medium">{{ zone.city }}</p>
                  <p class="text-cave-500 text-[0.72rem] mt-0.5">{{ zone.desc }}</p>
                </div>
              </div>
            </div>
            <p class="text-cave-500 text-[0.72rem] leading-relaxed mt-5 pt-4 border-t border-cave-700/40">
              📍 Siège social : Yaoundé, Cameroun<br>
              Livraison gratuite dès 50 000 FCFA.
            </p>
          </div>

          <!-- Réseaux sociaux -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-6">
            <h3 class="font-serif text-cave-200 text-base font-semibold mb-4"
                style="font-family:'Playfair Display',Georgia,serif">Suivez-nous</h3>
            <div class="flex gap-3">
              <a v-for="s in socials" :key="s.name" :href="s.href" :title="s.name"
                 class="flex-1 flex flex-col items-center gap-2 py-3.5 rounded-xl border
                        border-cave-600/40 bg-cave-700/20 hover:border-gold-400/40
                        hover:bg-gold-400/8 no-underline transition-all duration-200 group">
                <span v-html="s.svg"
                      class="text-cave-400 group-hover:text-gold-400 transition-colors duration-200" />
                <span class="text-cave-500 text-[0.6rem] uppercase tracking-wider
                             group-hover:text-cave-300 transition-colors duration-200">
                  {{ s.name }}
                </span>
              </a>
            </div>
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
      leave-to-class="opacity-0 translate-y-3">
      <div v-if="successMsg"
           class="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
                  bg-emerald-900/90 border border-emerald-500/40 rounded-full
                  px-7 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]
                  text-emerald-300 text-[0.82rem] flex items-center gap-3 whitespace-nowrap">
        <span class="text-emerald-400 text-lg">✓</span> {{ successMsg }}
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'

defineOptions({ name: 'ContactView' })

const isSending   = ref(false)
const globalError = ref('')
const successMsg  = ref('')

const form = reactive({
  firstName: '', lastName: '', email: '', phone: '',
  subject: 'conseil', customSubject: '', orderRef: '',
  message: '', urgency: 'normal',
})

const errors = reactive({
  firstName: '', lastName: '', email: '', message: '', customSubject: '',
})

const subjects = [
  { key: 'conseil',   label: 'Conseil',   icon: '🍷' },
  { key: 'commande',  label: 'Commande',  icon: '📦' },
  { key: 'livraison', label: 'Livraison', icon: '🚚' },
  { key: 'coffret',   label: 'Coffret',   icon: '🎁' },
  { key: 'autre',     label: 'Autre',     icon: '💬' },
]

const urgencies = [
  { key: 'faible', label: 'Faible', icon: '🟢', activeClass: 'border-emerald-500/60 bg-emerald-500/10 text-emerald-400 font-semibold' },
  { key: 'normal', label: 'Normal', icon: '🟡', activeClass: 'border-gold-400 bg-gold-400/10 text-gold-300 font-semibold'             },
  { key: 'urgent', label: 'Urgent', icon: '🔴', activeClass: 'border-red-500/60 bg-red-500/10 text-red-400 font-semibold'             },
]

const messagePlaceholder = computed(() => ({
  conseil:   'Décrivez l\'occasion, vos préférences, votre budget…',
  commande:  'Indiquez votre numéro de commande et votre problème…',
  livraison: 'Adresse, créneau souhaité, problème rencontré…',
  coffret:   'Occasion, nombre de personnes, budget, préférences…',
  autre:     'Décrivez votre demande en détail…',
} as Record<string, string>)[form.subject] ?? 'Votre message…')

const channels = [
  { label: 'WhatsApp',  icon: '💬', bgClass: 'bg-emerald-500/15', value: '+237 6XX XXX XXX',          desc: 'Réponse immédiate · 8h–20h',          href: 'https://wa.me/237600000000' },
  { label: 'Téléphone', icon: '📞', bgClass: 'bg-blue-500/15',    value: '+237 6XX XXX XXX',          desc: 'Lundi–Samedi · 8h–20h',               href: 'tel:+237600000000'         },
  { label: 'E-mail',    icon: '✉️', bgClass: 'bg-gold-400/15',    value: 'contact@eaudevie-cave.cm',  desc: 'Réponse sous 2h en journée',          href: 'mailto:contact@eaudevie-cave.cm' },
]

const today = new Date().getDay()
const hours = [
  { days: 'Lundi – Vendredi', time: '8h – 20h',  isToday: today >= 1 && today <= 5 },
  { days: 'Samedi',           time: '8h – 20h',  isToday: today === 6               },
  { days: 'Dimanche',         time: '10h – 18h', isToday: today === 0               },
]

const zones = [
  { city: 'Yaoundé',       desc: 'Standard 24–48h · Express le jour même' },
  { city: 'Douala',        desc: 'Standard 24–48h · Express disponible'   },
  { city: 'Autres villes', desc: 'Sur devis — contactez-nous'             },
]

const socials = [
  { name: 'Facebook',  href: '#', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>` },
  { name: 'Instagram', href: '#', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>` },
  { name: 'WhatsApp',  href: '#', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>` },
]

function validate(): boolean {
  Object.keys(errors).forEach(k => (errors as any)[k] = '')
  let ok = true
  if (!form.firstName.trim()) { errors.firstName = 'Requis.'; ok = false }
  if (!form.lastName.trim())  { errors.lastName  = 'Requis.'; ok = false }
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'E-mail invalide.'; ok = false
  }
  if (!form.message.trim() || form.message.length < 15) {
    errors.message = 'Au moins 15 caractères requis.'; ok = false
  }
  if (form.subject === 'autre' && !form.customSubject.trim()) {
    errors.customSubject = 'Précisez le sujet.'; ok = false
  }
  return ok
}

let toastTimer: ReturnType<typeof setTimeout> | null = null
async function handleSubmit() {
  globalError.value = ''
  if (!validate()) return
  isSending.value = true
  try {
    await new Promise(r => setTimeout(r, 1000))
    // 🔌 await contactService.send({ ...form })
    successMsg.value = 'Message envoyé ! Nous répondons sous 2h en journée.'
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { successMsg.value = '' }, 4000)
    Object.assign(form, { firstName: '', lastName: '', email: '', phone: '',
      subject: 'conseil', customSubject: '', orderRef: '', message: '', urgency: 'normal' })
  } catch (err) {
    globalError.value = err instanceof Error ? err.message : 'Erreur lors de l\'envoi.'
  } finally {
    isSending.value = false
  }
}
</script>

<style scoped>
.field-label { @apply block text-cave-400 text-[0.7rem] tracking-[0.14em] uppercase mb-2 font-medium; }
.field-input  { @apply w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100 text-sm px-4 py-3.5 outline-none placeholder:text-cave-600 focus:border-gold-400 hover:border-cave-500 transition-all duration-200; }
.field-error  { @apply text-red-400 text-xs mt-1.5 flex items-center gap-1; }
</style>