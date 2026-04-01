<template>
  <!--
    FAQ VIEW — Eau de Vie · Cave & Spiritueux
    Vue 3 Composition API + Tailwind
    Recherche live · Filtres catégories · Accordéon animé · CTA contact
    Cohérent avec cave-* / gold-*
  -->
  <div class="min-h-screen font-sans bg-cave-900">

    <!-- ══ HERO ═══════════════════════════════════════════════ -->
    <section class="relative overflow-hidden bg-cave-800 border-b border-gold-400/10">
      <div class="absolute inset-0 opacity-[0.03]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22><path d=%22M40 4 L76 40 L40 76 L4 40 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221%22/></svg>')" />
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 blur-3xl -translate-y-0"
           style="background:radial-gradient(ellipse,rgba(201,169,110,0.06) 0%,transparent 70%)" />

      <div class="relative z-10 max-w-screen-xl mx-auto px-8 py-20 text-center">
        <p class="text-gold-400 text-[0.62rem] tracking-[0.32em] uppercase mb-3 flex items-center justify-center gap-2">
          <span class="w-8 h-px bg-gold-400/60 inline-block" />
          Aide & Support
          <span class="w-8 h-px bg-gold-400/60 inline-block" />
        </p>
        <h1 class="font-serif text-cave-50 leading-tight mb-5"
            style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(2rem,4vw,3.2rem)">
          Questions fréquentes
        </h1>
        <p class="text-cave-300 text-[0.88rem] max-w-lg mx-auto leading-relaxed mb-10">
          Retrouvez les réponses aux questions les plus posées sur nos produits,
          livraisons, paiements et politiques de retour.
        </p>

        <!-- Barre de recherche hero -->
        <div class="max-w-xl mx-auto relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher une question…"
            class="w-full bg-cave-700/60 border border-cave-600/60 rounded-xl text-cave-100
                   text-[0.88rem] pl-12 pr-12 py-4 outline-none placeholder:text-cave-500
                   focus:border-gold-400 transition-all duration-200"
          />
          <Transition
            enter-active-class="transition-all duration-150 ease-out"
            enter-from-class="opacity-0 scale-75"
            enter-to-class="opacity-100 scale-100">
            <button v-if="searchQuery"
              @click="searchQuery = ''"
              class="absolute right-4 top-1/2 -translate-y-1/2 text-cave-500 hover:text-cave-200
                     bg-transparent border-none cursor-pointer transition-colors duration-200 p-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </Transition>
        </div>

        <!-- Compteur résultats recherche -->
        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-1"
          enter-to-class="opacity-100 translate-y-0">
          <p v-if="searchQuery" class="text-cave-500 text-[0.76rem] mt-3">
            <span class="text-gold-400 font-semibold">{{ filteredFaqs.length }}</span>
            résultat{{ filteredFaqs.length !== 1 ? 's' : '' }} pour
            «&nbsp;<span class="text-cave-300">{{ searchQuery }}</span>&nbsp;»
          </p>
        </Transition>
      </div>
    </section>

    <!-- ══ CORPS ══════════════════════════════════════════════ -->
    <section class="max-w-screen-xl mx-auto px-8 py-16">
      <div class="grid lg:grid-cols-[220px_1fr] gap-12 items-start">

        <!-- ── SIDEBAR CATÉGORIES ─────────────────────────── -->
        <aside class="lg:sticky lg:top-24 space-y-2">
          <p class="text-cave-500 text-[0.65rem] tracking-[0.2em] uppercase mb-4">Catégories</p>
          <button
            v-for="cat in categories" :key="cat.key"
            @click="activeCategory = cat.key"
            class="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl
                   border text-left text-[0.78rem] transition-all duration-200 cursor-pointer"
            :class="activeCategory === cat.key
              ? 'bg-gold-400/15 border-gold-400/60 text-gold-300 font-semibold'
              : 'border-cave-700/40 bg-transparent text-cave-400 hover:border-cave-600 hover:text-cave-300'"
          >
            <span class="flex items-center gap-2.5">
              <span>{{ cat.icon }}</span>
              {{ cat.label }}
            </span>
            <span class="text-[0.65rem] px-1.5 py-0.5 rounded-full shrink-0"
                  :class="activeCategory === cat.key
                    ? 'bg-gold-400/20 text-gold-400'
                    : 'bg-cave-700/60 text-cave-600'">
              {{ cat.count }}
            </span>
          </button>

          <!-- Lien contact direct -->
          <div class="pt-4 mt-4 border-t border-cave-700/40">
            <p class="text-cave-500 text-[0.68rem] leading-snug mb-3">
              Vous ne trouvez pas la réponse ?
            </p>
            <router-link to="/contact"
              class="flex items-center gap-2 text-gold-400 hover:text-gold-200 text-[0.76rem]
                     no-underline transition-colors duration-200">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              Nous contacter
            </router-link>
          </div>
        </aside>

        <!-- ── LISTE FAQ ───────────────────────────────────── -->
        <div>

          <!-- Résultats en mode recherche -->
          <div v-if="searchQuery">
            <div v-if="filteredFaqs.length === 0"
                 class="text-center py-20">
              <p class="text-4xl mb-4">🔍</p>
              <p class="text-cave-400 text-[0.9rem]">Aucun résultat pour « {{ searchQuery }} »</p>
              <p class="text-cave-600 text-[0.78rem] mt-2">Essayez avec d'autres mots-clés ou
                <router-link to="/contact" class="text-gold-400 hover:text-gold-200 no-underline">contactez-nous</router-link>.
              </p>
            </div>
            <div v-else class="space-y-3">
              <p class="text-cave-500 text-[0.72rem] mb-5">
                Résultats dans toutes les catégories
              </p>
              <FaqItem
                v-for="item in filteredFaqs" :key="item.id"
                :item="item"
                :is-open="openItems.has(item.id)"
                :search-query="searchQuery"
                @toggle="toggleItem(item.id)"
              />
            </div>
          </div>

          <!-- Mode catégorie normale -->
          <div v-else>
            <template v-for="cat in visibleCategories" :key="cat.key">
              <div class="mb-10">
                <!-- En-tête catégorie -->
                <div class="flex items-center gap-3 mb-5">
                  <span class="text-2xl">{{ cat.icon }}</span>
                  <div>
                    <h2 class="font-serif text-cave-100 text-xl font-semibold"
                        style="font-family:'Playfair Display',Georgia,serif">
                      {{ cat.label }}
                    </h2>
                    <p class="text-cave-500 text-[0.72rem]">{{ cat.count }} question{{ cat.count > 1 ? 's' : '' }}</p>
                  </div>
                </div>

                <!-- Accordéons -->
                <div class="space-y-3">
                  <FaqItem
                    v-for="item in getFaqsByCategory(cat.key)" :key="item.id"
                    :item="item"
                    :is-open="openItems.has(item.id)"
                    @toggle="toggleItem(item.id)"
                  />
                </div>
              </div>
            </template>
          </div>

        </div>
      </div>
    </section>

    <!-- ══ CTA CONTACT ════════════════════════════════════════ -->
    <section class="relative overflow-hidden border-t border-cave-700/30">
      <div class="absolute inset-0 bg-gradient-to-r from-cave-800 to-cave-700" />
      <div class="absolute inset-0 opacity-[0.025]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><path d=%22M30 0 L60 30 L30 60 L0 30 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221%22/></svg>')" />
      <div class="relative z-10 max-w-screen-xl mx-auto px-8 py-16 flex flex-wrap items-center justify-between gap-8">
        <div>
          <p class="text-gold-400 text-[0.62rem] tracking-[0.25em] uppercase mb-2">Besoin d'aide personnalisée ?</p>
          <h2 class="font-serif text-cave-100 text-2xl lg:text-3xl font-semibold"
              style="font-family:'Playfair Display',Georgia,serif">
            Notre équipe est à votre écoute
          </h2>
          <p class="text-cave-400 text-[0.84rem] mt-2 max-w-md leading-relaxed">
            Du conseil sommelier à la gestion de commande — nous répondons en moins de 2h,
            du lundi au samedi de 8h à 20h.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="https://wa.me/237600000000"
             class="flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30
                    hover:bg-emerald-500/25 text-emerald-300 font-semibold
                    text-[0.78rem] tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl
                    no-underline transition-all duration-200">
            💬 WhatsApp
          </a>
          <router-link to="/contact"
            class="flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                   text-[0.78rem] tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl
                   no-underline transition-all duration-200 group">
            Formulaire de contact
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                 class="group-hover:translate-x-0.5 transition-transform duration-200">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </router-link>
        </div>
      </div>
    </section>

  </div>
</template>

<!-- ══ COMPOSANT FAQITEM (local) ══════════════════════════════ -->
<script lang="ts">
export interface FaqEntry {
  id:       number
  question: string
  answer:   string
  category: string
  tags?:    string[]
}
</script>

<script setup lang="ts">
import { ref, computed, defineComponent, h, Transition as VTransition } from 'vue'

defineOptions({ name: 'FaqView' })

// ── Composant FaqItem inline ─────────────────────────────────
const FaqItem = defineComponent({
  name: 'FaqItem',
  props: {
    item:        { type: Object as () => FaqEntry, required: true },
    isOpen:      { type: Boolean, default: false },
    searchQuery: { type: String,  default: '' },
  },
  emits: ['toggle'],
  setup(props, { emit }) {
    function highlight(text: string): string {
      if (!props.searchQuery) return text
      const regex = new RegExp(`(${props.searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
      return text.replace(regex, '<mark class="bg-gold-400/25 text-gold-300 rounded px-0.5">$1</mark>')
    }
    return () => h('div', {
      class: `rounded-xl border transition-all duration-200 overflow-hidden
              ${props.isOpen ? 'border-gold-400/30 bg-cave-800' : 'border-cave-700/40 bg-cave-800/50 hover:border-cave-600/60'}`,
    }, [
      h('button', {
        onClick: () => emit('toggle'),
        class: 'w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer bg-transparent border-none',
      }, [
        h('span', {
          class: `text-[0.88rem] font-medium leading-snug transition-colors duration-200 ${props.isOpen ? 'text-gold-300' : 'text-cave-200'}`,
          innerHTML: highlight(props.item.question),
        }),
        h('span', {
          class: `shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300
                  ${props.isOpen ? 'border-gold-400/50 bg-gold-400/10 text-gold-400 rotate-180' : 'border-cave-600/50 text-cave-500'}`,
          style: 'transform-origin: center',
        }, [
          h('svg', { width: 11, height: 11, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.5',
            style: `transform: rotate(${props.isOpen ? '180deg' : '0deg'}); transition: transform 0.3s ease` },
            [h('polyline', { points: '6 9 12 15 18 9' })]),
        ]),
      ]),
      props.isOpen
        ? h('div', { class: 'px-6 pb-6 border-t border-cave-700/40' }, [
            h('p', {
              class: 'text-cave-400 text-[0.84rem] leading-relaxed mt-4',
              innerHTML: highlight(props.item.answer),
            }),
            props.item.tags?.length
              ? h('div', { class: 'flex flex-wrap gap-2 mt-4' },
                  props.item.tags.map(tag =>
                    h('span', { class: 'bg-cave-700/60 border border-cave-600/40 rounded text-cave-500 text-[0.62rem] px-2 py-0.5' }, tag)
                  )
                )
              : null,
          ])
        : null,
    ])
  },
})

// ── État ─────────────────────────────────────────────────────
const searchQuery    = ref('')
const activeCategory = ref('all')
const openItems      = ref<Set<number>>(new Set([1]))

function toggleItem(id: number) {
  const s = new Set(openItems.value)
  s.has(id) ? s.delete(id) : s.add(id)
  openItems.value = s
}

// ── Catégories ───────────────────────────────────────────────
const categories = computed(() => {
  const all = [
    { key: 'all',      label: 'Toutes',      icon: '📋' },
    { key: 'commande', label: 'Commandes',   icon: '📦' },
    { key: 'livraison',label: 'Livraison',   icon: '🚚' },
    { key: 'paiement', label: 'Paiement',    icon: '💳' },
    { key: 'produits', label: 'Produits',    icon: '🍷' },
    { key: 'compte',   label: 'Mon compte',  icon: '👤' },
    { key: 'retours',  label: 'Retours',     icon: '↩' },
  ]
  return all.map(c => ({
    ...c,
    count: c.key === 'all' ? faqs.length : faqs.filter(f => f.category === c.key).length,
  }))
})

const visibleCategories = computed(() =>
  activeCategory.value === 'all'
    ? categories.value.filter(c => c.key !== 'all' && c.count > 0)
    : categories.value.filter(c => c.key === activeCategory.value && c.count > 0)
)

function getFaqsByCategory(cat: string): FaqEntry[] {
  return faqs.filter(f => f.category === cat)
}

const filteredFaqs = computed(() => {
  if (!searchQuery.value.trim()) return []
  const q = searchQuery.value.toLowerCase()
  return faqs.filter(f =>
    f.question.toLowerCase().includes(q) ||
    f.answer.toLowerCase().includes(q) ||
    f.tags?.some(t => t.toLowerCase().includes(q))
  )
})

// ── Données FAQ ──────────────────────────────────────────────
const faqs: FaqEntry[] = [
  // COMMANDES
  {
    id: 1, category: 'commande',
    question: 'Comment passer une commande sur Eau de Vie ?',
    answer: 'Parcourez notre catalogue, ajoutez les produits souhaités à votre panier, puis accédez au tunnel de commande. Vous pouvez commander en tant qu\'invité ou créer un compte pour suivre vos commandes et bénéficier d\'offres exclusives.',
    tags: ['panier', 'commander', 'compte'],
  },
  {
    id: 2, category: 'commande',
    question: 'Puis-je modifier ou annuler ma commande après confirmation ?',
    answer: 'Oui, dans les 30 minutes suivant la confirmation. Passé ce délai, la commande est en cours de préparation et ne peut plus être modifiée. Contactez-nous immédiatement via WhatsApp au +237 6XX XXX XXX pour toute urgence.',
    tags: ['annulation', 'modification', 'délai'],
  },
  {
    id: 3, category: 'commande',
    question: 'Comment suivre l\'état de ma commande ?',
    answer: 'Connectez-vous à votre espace client, section « Mes commandes ». Vous recevez également un SMS à chaque étape : confirmation, expédition et livraison. En cas de question, notre équipe WhatsApp reste disponible.',
    tags: ['suivi', 'SMS', 'espace client'],
  },
  {
    id: 4, category: 'commande',
    question: 'Y a-t-il une commande minimum ?',
    answer: 'Aucune commande minimum n\'est requise. La livraison gratuite s\'applique dès 50 000 FCFA d\'achat. En dessous, des frais de livraison standard de 2 500 FCFA s\'appliquent.',
    tags: ['minimum', 'livraison gratuite', 'frais'],
  },
  // LIVRAISON
  {
    id: 5, category: 'livraison',
    question: 'Dans quelles villes livrez-vous ?',
    answer: 'Nous livrons actuellement à Yaoundé et Douala. Pour les autres villes du Cameroun, contactez-nous afin d\'établir un devis personnalisé selon votre localisation.',
    tags: ['Yaoundé', 'Douala', 'zones'],
  },
  {
    id: 6, category: 'livraison',
    question: 'Quels sont les délais de livraison ?',
    answer: 'La livraison standard est effectuée sous 24 à 48h. La livraison express le jour même est disponible pour les commandes passées avant 17h à Yaoundé et Douala. Une livraison planifiée sur créneau est également proposée.',
    tags: ['délai', 'express', '24h', '48h'],
  },
  {
    id: 7, category: 'livraison',
    question: 'La livraison est-elle gratuite ?',
    answer: 'Oui, la livraison est offerte pour toute commande d\'un montant supérieur ou égal à 50 000 FCFA. Pour les commandes inférieures, les frais standard sont de 2 500 FCFA. La livraison express est facturée 3 500 FCFA quelle que soit la valeur de la commande.',
    tags: ['gratuit', 'frais de port', '50000'],
  },
  {
    id: 8, category: 'livraison',
    question: 'Comment les bouteilles sont-elles emballées pour la livraison ?',
    answer: 'Chaque commande est soigneusement emballée dans des cartons renforcés avec calages individuels pour chaque bouteille. Pour les coffrets cadeaux, un emballage premium avec ruban est inclus sans supplément.',
    tags: ['emballage', 'protection', 'coffret'],
  },
  // PAIEMENT
  {
    id: 9, category: 'paiement',
    question: 'Quels modes de paiement acceptez-vous ?',
    answer: 'Nous acceptons MTN Mobile Money, Orange Money, les cartes bancaires Visa et Mastercard (paiement 3D Secure), ainsi que le paiement en espèces à la livraison. Le paiement mobile est recommandé pour sa rapidité.',
    tags: ['MTN', 'Orange Money', 'Visa', 'Mastercard', 'espèces'],
  },
  {
    id: 10, category: 'paiement',
    question: 'Le paiement en ligne est-il sécurisé ?',
    answer: 'Oui. Toutes les transactions sont cryptées SSL et nos paiements par carte utilisent le protocole 3D Secure. Nous ne stockons aucune donnée bancaire sur nos serveurs. Les paiements Mobile Money s\'effectuent directement via les plateformes MTN et Orange.',
    tags: ['sécurité', 'SSL', '3D Secure', 'cryptage'],
  },
  {
    id: 11, category: 'paiement',
    question: 'Puis-je payer en plusieurs fois ?',
    answer: 'Le paiement en plusieurs fois n\'est pas encore disponible sur notre boutique en ligne. Cependant, pour les commandes importantes (>150 000 FCFA), contactez-nous pour discuter d\'un arrangement.',
    tags: ['mensualités', 'échelonné', 'gros volumes'],
  },
  {
    id: 12, category: 'paiement',
    question: 'Comment fonctionnent les codes promo ?',
    answer: 'Saisissez votre code dans le champ prévu à cet effet lors du paiement, avant de confirmer votre commande. La réduction est appliquée immédiatement. Un seul code promo par commande. Les codes ne sont pas cumulables avec d\'autres promotions.',
    tags: ['code promo', 'réduction', 'discount'],
  },
  // PRODUITS
  {
    id: 13, category: 'produits',
    question: 'Vos produits sont-ils authentiques ?',
    answer: 'Absolument. Tous nos produits proviennent directement d\'importateurs agréés et de distributeurs officiels. Chaque bouteille est accompagnée de ses documents d\'authenticité. Nous ne vendons aucune contrefaçon.',
    tags: ['authenticité', 'original', 'certifié'],
  },
  {
    id: 14, category: 'produits',
    question: 'Comment sont stockés les vins et spiritueux ?',
    answer: 'Notre entrepôt maintient une température contrôlée entre 14°C et 18°C, avec un taux d\'humidité stable à 65–70%. Les vins sont conservés à l\'horizontale et à l\'abri de la lumière, conformément aux normes professionnelles.',
    tags: ['stockage', 'température', 'conservation'],
  },
  {
    id: 15, category: 'produits',
    question: 'Proposez-vous des conseils de dégustation ?',
    answer: 'Oui ! Notre équipe comprend un sommelier certifié disponible par WhatsApp ou via notre formulaire de contact. Décrivez-nous l\'occasion, vos préférences et votre budget — nous vous proposerons la sélection idéale.',
    tags: ['sommelier', 'conseil', 'dégustation', 'accord mets-vins'],
  },
  {
    id: 16, category: 'produits',
    question: 'Puis-je commander des produits non listés sur le site ?',
    answer: 'Pour des références spécifiques non disponibles en ligne, contactez-nous. Si le produit est importable, nous pouvons le sourcer sur commande. Des délais supplémentaires s\'appliquent (généralement 7 à 14 jours).',
    tags: ['commande spéciale', 'import', 'sourcing'],
  },
  // COMPTE
  {
    id: 17, category: 'compte',
    question: 'Est-il obligatoire de créer un compte pour commander ?',
    answer: 'Non, vous pouvez commander en tant qu\'invité. Cependant, créer un compte vous permet de suivre vos commandes, sauvegarder vos adresses, accéder à votre historique et bénéficier d\'offres exclusives réservées aux membres.',
    tags: ['invité', 'inscription', 'avantages'],
  },
  {
    id: 18, category: 'compte',
    question: 'J\'ai oublié mon mot de passe, que faire ?',
    answer: 'Cliquez sur « Mot de passe oublié » sur la page de connexion. Vous recevrez un e-mail avec un lien de réinitialisation valable 30 minutes. Vérifiez aussi vos spams si vous ne recevez pas l\'e-mail.',
    tags: ['mot de passe', 'réinitialisation', 'connexion'],
  },
  {
    id: 19, category: 'compte',
    question: 'Comment me désinscrire de la newsletter ?',
    answer: 'Cliquez sur le lien de désabonnement en bas de chaque e-mail, ou accédez à votre compte, section « Préférences de communication ». La désinscription est prise en compte immédiatement.',
    tags: ['newsletter', 'désabonnement', 'e-mail'],
  },
  // RETOURS
  {
    id: 20, category: 'retours',
    question: 'Quelle est votre politique de retour ?',
    answer: 'Vous disposez de 7 jours après réception pour signaler un problème. Les retours sont acceptés uniquement pour les produits défectueux, endommagés lors de la livraison ou ne correspondant pas à votre commande. Les produits ouverts ne peuvent pas être retournés.',
    tags: ['retour', '7 jours', 'défectueux', 'remboursement'],
  },
  {
    id: 21, category: 'retours',
    question: 'Ma bouteille est arrivée cassée, que faire ?',
    answer: 'Contactez-nous dans les 24h par WhatsApp ou e-mail avec des photos du produit endommagé et de l\'emballage. Nous procéderons soit à un remplacement, soit à un remboursement intégral sous 48h, selon votre préférence.',
    tags: ['cassé', 'endommagé', 'photo', 'remplacement'],
  },
  {
    id: 22, category: 'retours',
    question: 'Les cartes cadeaux sont-elles remboursables ?',
    answer: 'Non. Les cartes cadeaux ne sont ni remboursables ni échangeables contre de l\'argent. Elles sont valables 12 mois à compter de la date d\'achat et utilisables en une ou plusieurs fois sur l\'ensemble de notre catalogue.',
    tags: ['carte cadeau', 'remboursement', '12 mois'],
  },
]
</script>

<style scoped>
/* Rien de spécifique — tout est en Tailwind */
</style>