<template>
  <!--
    FOOTER — Newsletter + liens + contact + bas de page
    ✅ 100% Tailwind — zéro <style scoped>
    ❌ SUPPRIMÉ : "fixed"              → un footer ne doit JAMAIS être fixed
    ❌ SUPPRIMÉ : "mx-auto"            → inutile sur un footer full-width
    ❌ SUPPRIMÉ : "mix-blend-saturation" → déformait les couleurs
    ❌ SUPPRIMÉ : "border-gold/15"     → remplacé par "border-gold-400/15" (correct Tailwind)
  -->
  <footer class="font-sans w-full">

    <!-- ── BANDE NEWSLETTER ──────────────────────────────── -->
    <div class="bg-cave-700 border-t border-gold-400/20 px-8 py-10">
      <div class="max-w-screen-xl mx-auto flex flex-wrap items-center gap-6">

        <!-- Texte -->
        <div class="flex-1 min-w-[220px]">
          <h3 class="font-serif text-gold-200 text-xl font-semibold mb-1">
            Recevez nos sélections exclusives
          </h3>
          <p class="text-cave-400 text-[0.82rem] leading-relaxed">
            Nouveautés, promotions et conseils de notre sommelier — en avant-première.
          </p>
        </div>

        <!-- Formulaire -->
        <form class="flex flex-wrap gap-2" @submit.prevent="handleSubscribe">
          <input
            v-model="email"
            type="email"
            placeholder="votre@email.com"
            required
            class="bg-white/5 border border-gold-400/20 rounded text-cave-100
                   text-[0.82rem] px-4 py-2.5 w-64 outline-none
                   placeholder:text-cave-500 focus:border-gold-400
                   transition-colors duration-200"
          />
          <button
            type="submit"
            :disabled="isSubscribing"
            class="bg-gold-400 hover:bg-gold-500 text-cave-800 font-semibold
                   text-[0.78rem] tracking-widest uppercase px-6 py-2.5 rounded
                   border-none cursor-pointer whitespace-nowrap
                   transition-colors duration-200
                   disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isSubscribing ? 'Envoi...' : "S'abonner" }}
          </button>
        </form>

        <!-- Feedback -->
        <Transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
        >
          <p
            v-if="subscribeMsg"
            class="w-full text-[0.8rem] mt-1"
            :class="subscribeOk ? 'text-emerald-400' : 'text-red-400'"
          >
            {{ subscribeMsg }}
          </p>
        </Transition>
      </div>
    </div>

    <!-- ── FOOTER PRINCIPAL ──────────────────────────────── -->
    <div class="bg-cave-800 px-8 pt-12 pb-8">
      <div class="max-w-screen-xl mx-auto
                  grid grid-cols-1 md:grid-cols-2
                  lg:grid-cols-[2fr_1fr_1fr_1fr_1.5fr] gap-10">

        <!-- COL 1 — Brand -->
        <div>
          <p class="font-serif text-gold-400 tracking-[0.18em] text-xl font-bold">EAU DE VIE</p>
          <p class="text-cave-500 text-[0.58rem] tracking-[0.22em] uppercase mt-1 mb-4">
            Cave &amp; Spiritueux · Cameroun
          </p>
          <p class="text-cave-400 text-[0.8rem] leading-relaxed mb-5">
            Votre cave en ligne de référence au Cameroun. Sélection de vins fins,
            spiritueux d'exception et champagnes de prestige, livrés chez vous.
          </p>
          <!-- Réseaux sociaux -->
          <div class="flex gap-2">
            <a
              v-for="s in socials"
              :key="s.name"
              :href="s.href"
              :title="s.name"
              class="w-8 h-8 border border-gold-400/20 rounded-md
                     flex items-center justify-center text-cave-400
                     hover:border-gold-400 hover:text-gold-400 hover:bg-gold-400/10
                     transition-all duration-200 no-underline"
            >
              <!-- Facebook -->
              <svg v-if="s.name === 'Facebook'" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              <!-- Instagram -->
              <svg v-else-if="s.name === 'Instagram'" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
              <!-- WhatsApp -->
              <svg v-else-if="s.name === 'WhatsApp'" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- COL 2 — Notre Cave -->
        <div>
          <h4 class="text-gold-400 text-[0.67rem] font-medium tracking-[0.18em]
                     uppercase mb-4 pb-2 border-b border-gold-400/10">
            Notre Cave
          </h4>
          <ul class="list-none p-0 m-0 flex flex-col gap-1.5">
            <li v-for="l in caveLinks" :key="l.label">
              <router-link
                :to="l.to"
                class="text-cave-400 hover:text-gold-300 text-[0.8rem]
                       no-underline transition-colors duration-200"
              >{{ l.label }}</router-link>
            </li>
          </ul>
        </div>

        <!-- COL 3 — Mon Compte -->
        <div>
          <h4 class="text-gold-400 text-[0.67rem] font-medium tracking-[0.18em]
                     uppercase mb-4 pb-2 border-b border-gold-400/10">
            Mon Compte
          </h4>
          <ul class="list-none p-0 m-0 flex flex-col gap-1.5">
            <li v-for="l in accountLinks" :key="l.label">
              <router-link
                :to="l.to"
                class="text-cave-400 hover:text-gold-300 text-[0.8rem]
                       no-underline transition-colors duration-200"
              >{{ l.label }}</router-link>
            </li>
          </ul>
        </div>

        <!-- COL 4 — Informations -->
        <div>
          <h4 class="text-gold-400 text-[0.67rem] font-medium tracking-[0.18em]
                     uppercase mb-4 pb-2 border-b border-gold-400/10">
            Informations
          </h4>
          <ul class="list-none p-0 m-0 flex flex-col gap-1.5">
            <li v-for="l in infoLinks" :key="l.label">
              <router-link
                :to="l.to"
                class="text-cave-400 hover:text-gold-300 text-[0.8rem]
                       no-underline transition-colors duration-200"
              >{{ l.label }}</router-link>
            </li>
          </ul>
        </div>

        <!-- COL 5 — Contact & Paiements -->
        <div>
          <h4 class="text-gold-400 text-[0.67rem] font-medium tracking-[0.18em]
                     uppercase mb-4 pb-2 border-b border-gold-400/10">
            Contact
          </h4>
          <ul class="list-none p-0 m-0 flex flex-col gap-3 mb-5">
            <li
              v-for="info in contactInfo"
              :key="info.label"
              class="flex items-start gap-2.5 text-cave-400 text-[0.78rem] leading-relaxed"
            >
              <span class="text-gold-400 mt-0.5 shrink-0" v-html="info.icon" />
              <span v-html="info.text" />
            </li>
          </ul>

          <p class="text-cave-500 text-[0.62rem] tracking-[0.12em] uppercase mb-2">
            Paiements acceptés
          </p>
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="p in payments"
              :key="p"
              class="bg-white/3 border border-white/8 rounded
                     text-cave-400 text-[0.62rem] px-2.5 py-1"
            >{{ p }}</span>
          </div>
        </div>

      </div>
    </div>

    <!-- ── BARRE BASSE ────────────────────────────────────── -->
    <div class="bg-cave-900 border-t border-white/5 px-8 py-3.5">
      <div class="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <p class="text-cave-500 text-[0.68rem]">
          © {{ currentYear }} Cave Eau de Vie · Tous droits réservés · Yaoundé, Cameroun
        </p>
        <p class="text-cave-500 text-[0.64rem]">
          🔞 Vente d'alcool interdite aux mineurs de moins de 18 ans. &nbsp;
          <router-link
            to="/consommation-responsable"
            class="text-cave-400 hover:text-gold-400 no-underline transition-colors duration-200"
          >
            Consommation responsable
          </router-link>
        </p>
      </div>
    </div>

  </footer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
// 🔌 Décommenter quand le backend est prêt :
// import { newsletterService } from '@/services/api'

defineOptions({ name: 'AppFooter' })

const email         = ref('')
const isSubscribing = ref(false)
const subscribeMsg  = ref('')
const subscribeOk   = ref(false)
const currentYear   = computed(() => new Date().getFullYear())

async function handleSubscribe() {
  isSubscribing.value = true
  subscribeMsg.value  = ''
  try {
    // 🟡 MOCK — simulé localement (pas de backend)
    await new Promise(r => setTimeout(r, 800))

    // 🔌 VRAI APPEL — décommenter quand backend prêt
    // await newsletterService.subscribe(email.value)

    subscribeMsg.value = '✓ Merci ! Vous êtes bien inscrit(e) à notre newsletter.'
    subscribeOk.value  = true
    email.value        = ''
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Une erreur est survenue. Réessayez.'
    subscribeMsg.value = `✗ ${msg}`
    subscribeOk.value  = false
  } finally {
    isSubscribing.value = false
  }
}

// ── Données statiques ─────────────────────────────────────────
const socials = [
  { name: 'Facebook',  href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'WhatsApp',  href: '#' },
]
const caveLinks = [
  { label: 'Vins Rouges',      to: '/catalogue?type=rouge' },
  { label: 'Vins Blancs',      to: '/catalogue?type=blanc' },
  { label: 'Champagnes',       to: '/catalogue?type=champagne' },
  { label: 'Whiskies',         to: '/catalogue?type=whisky' },
  { label: 'Cognacs',          to: '/catalogue?type=cognac' },
  { label: 'Rhums',            to: '/catalogue?type=rhum' },
  { label: 'Coffrets Cadeaux', to: '/coffrets' },
  { label: 'Promotions',       to: '/catalogue?sort=promo' },
]
const accountLinks = [
  { label: 'Mon espace client', to: '/account' },
  { label: 'Mes commandes',     to: '/account/orders' },
  { label: 'Mes favoris',       to: '/favoris' },
  { label: 'Mes adresses',      to: '/account/addresses' },
  { label: 'Connexion',         to: '/login' },
  { label: 'Créer un compte',   to: '/register' },
]
const infoLinks = [
  { label: 'À propos de nous',    to: '/about' },
  { label: 'Livraison & Retours', to: '/livraison' },
  { label: 'Blog & Conseils',     to: '/blog' },
  { label: 'FAQ',                 to: '/faq' },
  { label: 'Nous contacter',      to: '/contact' },
  { label: 'CGV',                 to: '/cgv' },
  { label: 'Confidentialité',     to: '/confidentialite' },
]
const contactInfo = [
  {
    label: 'adresse',
    icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    text: 'Yaoundé, Cameroun<br><small style="color:#4A3028;font-size:0.7rem">Livraison Yaoundé &amp; Douala</small>',
  },
  {
    label: 'téléphone',
    icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    text: '+237 6XX XXX XXX',
  },
  {
    label: 'email',
    icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    text: 'contact@eaudevie-cave.cm',
  },
  {
    label: 'horaires',
    icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    text: 'Lun–Sam : 8h–20h<br><small style="color:#4A3028;font-size:0.7rem">Dim : 10h–18h</small>',
  },
]
const payments = ['📱 MTN Money', '📱 Orange Money', '💳 Visa / MC', '💵 Cash']
</script>