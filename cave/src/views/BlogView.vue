<template>
  <div class="bg-cave-50 font-sans min-h-screen">

    <!-- ══════════════════════════════════════════════════════
         HERO BLOG
    ══════════════════════════════════════════════════════ -->
    <section class="relative bg-cave-800 py-16 px-8 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1400&q=60&auto=format&fit=crop"
        alt="Blog"
        class="absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-cave-900/80 to-transparent" />
      <div class="relative z-10 max-w-screen-xl mx-auto">
        <nav class="flex items-center gap-2 text-cave-400 text-xs tracking-widest uppercase mb-5">
          <router-link to="/" class="hover:text-gold-400 transition-colors no-underline">Accueil</router-link>
          <span class="opacity-40">/</span>
          <span class="text-gold-400">Blog & Conseils</span>
        </nav>
        <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-3">Notre magazine</p>
        <h1 class="font-serif text-white text-4xl lg:text-5xl font-bold mb-3">
          Blog &amp; Conseils
        </h1>
        <p class="text-cave-300 text-sm max-w-lg leading-relaxed">
          Découvrez nos guides de dégustation, nos conseils de sommelier et les actualités
          du monde du vin et des spiritueux.
        </p>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         ARTICLE À LA UNE
    ══════════════════════════════════════════════════════ -->
    <section class="max-w-screen-xl mx-auto px-8 py-10">
      <div
        class="group relative rounded-2xl overflow-hidden cursor-pointer
               hover:shadow-[0_12px_48px_rgba(0,0,0,0.15)] transition-all duration-500"
        style="height: 460px"
        @click="openArticle(featuredArticle)"
      >
        <img
          :src="featuredArticle.cover"
          :alt="featuredArticle.title"
          class="absolute inset-0 w-full h-full object-cover
                 group-hover:scale-105 transition-transform duration-700"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-cave-900/95 via-cave-900/40 to-transparent" />

        <div class="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
          <div class="flex items-center gap-3 mb-4">
            <span class="bg-gold-400 text-cave-800 text-[0.62rem] font-bold tracking-[0.15em]
                         uppercase px-3 py-1 rounded-full">
              À la une
            </span>
            <span class="bg-cave-700/80 text-cave-300 text-[0.62rem] tracking-widest
                         uppercase px-3 py-1 rounded-full">
              {{ featuredArticle.categorie }}
            </span>
          </div>
          <h2 class="font-serif text-white text-2xl lg:text-4xl font-bold leading-tight mb-3
                     group-hover:text-gold-300 transition-colors duration-300 max-w-3xl">
            {{ featuredArticle.title }}
          </h2>
          <p class="text-cave-300 text-sm leading-relaxed mb-5 max-w-2xl line-clamp-2">
            {{ featuredArticle.excerpt }}
          </p>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-gold-400/20 flex items-center justify-center
                          font-serif text-gold-400 text-xs font-bold">
                {{ featuredArticle.authorInitials }}
              </div>
              <span class="text-cave-300 text-xs">{{ featuredArticle.author }}</span>
            </div>
            <span class="text-cave-500 text-xs">·</span>
            <span class="text-cave-400 text-xs">{{ featuredArticle.date }}</span>
            <span class="text-cave-500 text-xs">·</span>
            <span class="text-cave-400 text-xs">{{ featuredArticle.readTime }} min de lecture</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         CORPS — grille articles + sidebar
    ══════════════════════════════════════════════════════ -->
    <div class="max-w-screen-xl mx-auto px-8 pb-16">
      <div class="flex gap-10 items-start">

        <!-- ── GRILLE ARTICLES ──────────────────────────── -->
        <div class="flex-1 min-w-0">

          <!-- Filtres catégories -->
          <div class="flex gap-2 flex-wrap mb-8 pb-6 border-b border-cave-100">
            <button
              v-for="cat in categories"
              :key="cat.key"
              @click="activeCategory = cat.key"
              class="px-4 py-2 rounded-full text-xs tracking-widest uppercase font-medium
                     border transition-all duration-200 cursor-pointer"
              :class="activeCategory === cat.key
                ? 'bg-cave-800 text-white border-cave-800'
                : 'border-cave-200 text-cave-500 bg-white hover:border-gold-400/50 hover:text-gold-600'"
            >
              {{ cat.label }}
              <span class="ml-1 opacity-60">{{ cat.count }}</span>
            </button>
          </div>

          <!-- Grille articles -->
          <div v-if="filteredArticles.length" class="grid md:grid-cols-2 gap-6 mb-10">
            <article
              v-for="article in paginatedArticles"
              :key="article.id"
              class="group bg-white border border-cave-100 hover:border-gold-400/40
                     rounded-xl overflow-hidden cursor-pointer transition-all duration-300
                     hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
              @click="openArticle(article)"
            >
              <!-- Cover -->
              <div class="relative overflow-hidden" style="height:200px">
                <img
                  :src="article.cover"
                  :alt="article.title"
                  class="w-full h-full object-cover group-hover:scale-105
                         transition-transform duration-500"
                />
                <span class="absolute top-3 left-3 bg-cave-800/80 text-cave-200 text-[0.6rem]
                             tracking-widest uppercase px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {{ article.categorie }}
                </span>
              </div>

              <!-- Contenu -->
              <div class="p-5">
                <div class="flex items-center gap-2 mb-3">
                  <span class="text-cave-400 text-xs">{{ article.date }}</span>
                  <span class="text-cave-300 text-xs">·</span>
                  <span class="text-cave-400 text-xs">{{ article.readTime }} min</span>
                </div>
                <h3 class="font-serif text-cave-800 text-lg font-bold leading-snug mb-2
                           group-hover:text-gold-600 transition-colors duration-200 line-clamp-2">
                  {{ article.title }}
                </h3>
                <p class="text-cave-500 text-sm leading-relaxed line-clamp-3 mb-4">
                  {{ article.excerpt }}
                </p>
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-7 h-7 rounded-full bg-gold-400/15 flex items-center justify-center
                                font-serif text-gold-600 text-xs font-bold">
                      {{ article.authorInitials }}
                    </div>
                    <span class="text-cave-500 text-xs">{{ article.author }}</span>
                  </div>
                  <span class="text-gold-600 text-xs font-medium tracking-widest uppercase
                               group-hover:text-gold-500 transition-colors">
                    Lire →
                  </span>
                </div>
              </div>
            </article>
          </div>

          <!-- Vide -->
          <div v-else class="text-center py-16">
            <p class="text-4xl mb-3">📰</p>
            <p class="font-serif text-cave-600 text-lg mb-2">Aucun article dans cette catégorie</p>
            <button @click="activeCategory = 'tous'"
                    class="text-gold-600 text-sm hover:underline bg-transparent border-none cursor-pointer">
              Voir tous les articles
            </button>
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="flex items-center justify-center gap-2">
            <button
              @click="currentPage > 1 && currentPage--"
              :disabled="currentPage === 1"
              class="w-9 h-9 flex items-center justify-center rounded-lg border
                     transition-all duration-150 cursor-pointer bg-white"
              :class="currentPage === 1 ? 'border-cave-100 text-cave-300 cursor-not-allowed' : 'border-cave-200 text-cave-600 hover:border-gold-400'"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button
              v-for="p in totalPages" :key="p" @click="currentPage = p"
              class="w-9 h-9 flex items-center justify-center rounded-lg border text-sm
                     transition-all duration-150 cursor-pointer"
              :class="p === currentPage ? 'bg-cave-800 border-cave-800 text-white font-bold' : 'border-cave-200 text-cave-600 bg-white hover:border-gold-400'"
            >{{ p }}</button>
            <button
              @click="currentPage < totalPages && currentPage++"
              :disabled="currentPage === totalPages"
              class="w-9 h-9 flex items-center justify-center rounded-lg border
                     transition-all duration-150 cursor-pointer bg-white"
              :class="currentPage === totalPages ? 'border-cave-100 text-cave-300 cursor-not-allowed' : 'border-cave-200 text-cave-600 hover:border-gold-400'"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>

        <!-- ── SIDEBAR ──────────────────────────────────── -->
        <aside class="hidden lg:block w-72 shrink-0 sticky top-24 flex flex-col gap-6">

          <!-- Recherche -->
          <div class="bg-white border border-cave-100 rounded-xl p-4">
            <p class="text-cave-700 text-xs font-semibold tracking-widest uppercase mb-3">Rechercher</p>
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Bordeaux, accord mets…"
                class="w-full bg-cave-50 border border-cave-100 focus:border-gold-400
                       rounded-lg text-cave-700 text-sm px-4 py-2.5 pl-9 outline-none
                       transition-colors placeholder:text-cave-400"
              />
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-cave-400"
                   width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
          </div>

          <!-- Articles populaires -->
          <div class="bg-white border border-cave-100 rounded-xl p-5">
            <p class="text-cave-700 text-xs font-semibold tracking-widest uppercase mb-4
                       pb-2 border-b border-cave-100">
              Articles Populaires
            </p>
            <div class="flex flex-col gap-4">
              <div
                v-for="art in popularArticles"
                :key="art.id"
                class="flex gap-3 cursor-pointer group"
                @click="openArticle(art)"
              >
                <img :src="art.cover" :alt="art.title"
                     class="w-14 h-14 rounded-lg object-cover shrink-0
                            group-hover:opacity-80 transition-opacity" />
                <div class="min-w-0">
                  <h4 class="text-cave-700 text-xs font-semibold leading-snug line-clamp-2
                             group-hover:text-gold-600 transition-colors duration-200">
                    {{ art.title }}
                  </h4>
                  <p class="text-cave-400 text-[0.65rem] mt-1">{{ art.date }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Tags -->
          <div class="bg-white border border-cave-100 rounded-xl p-5">
            <p class="text-cave-700 text-xs font-semibold tracking-widest uppercase mb-4
                       pb-2 border-b border-cave-100">
              Sujets
            </p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="tag in tags"
                :key="tag"
                @click="searchQuery = tag"
                class="text-[0.7rem] border border-cave-100 hover:border-gold-400/60
                       text-cave-500 hover:text-gold-600 rounded-full px-3 py-1
                       bg-transparent cursor-pointer transition-all duration-150"
              >
                {{ tag }}
              </button>
            </div>
          </div>

          <!-- Promo newsletter -->
          <div class="bg-cave-800 border border-gold-400/20 rounded-xl p-5">
            <p class="font-serif text-gold-300 text-base font-semibold mb-2">
              Restez informé
            </p>
            <p class="text-cave-400 text-xs leading-relaxed mb-4">
              Recevez nos nouveaux articles et sélections chaque semaine.
            </p>
            <input
              v-model="sidebarEmail"
              type="email"
              placeholder="votre@email.com"
              class="w-full bg-cave-700 border border-cave-600 rounded-lg text-cave-100
                     text-xs px-3 py-2.5 outline-none focus:border-gold-400
                     placeholder:text-cave-500 transition-colors mb-2"
            />
            <button
              @click="subscribeNewsletter"
              class="w-full bg-gold-400 hover:bg-gold-300 text-cave-800 font-semibold
                     text-xs tracking-widest uppercase py-2.5 rounded-lg border-none
                     cursor-pointer transition-colors duration-200"
            >
              S'abonner
            </button>
          </div>

        </aside>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════
         MODAL ARTICLE (lecture)
    ══════════════════════════════════════════════════════ -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="selectedArticle"
        class="fixed inset-0 bg-cave-900/80 z-50 flex items-start justify-center
               overflow-y-auto py-8 px-4"
        @click.self="selectedArticle = null"
      >
        <div class="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden">

          <!-- Cover modal -->
          <div class="relative" style="height: 300px">
            <img :src="selectedArticle.cover" :alt="selectedArticle.title"
                 class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-cave-900/60 to-transparent" />
            <!-- Fermer -->
            <button
              @click="selectedArticle = null"
              class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white
                     flex items-center justify-center border-none cursor-pointer
                     transition-colors duration-200 text-cave-700 text-lg font-bold"
            >✕</button>
            <span class="absolute bottom-4 left-6 bg-gold-400 text-cave-800 text-xs
                         font-bold tracking-widest uppercase px-3 py-1 rounded-full">
              {{ selectedArticle.categorie }}
            </span>
          </div>

          <!-- Contenu modal -->
          <div class="p-8">
            <div class="flex items-center gap-3 mb-4 text-cave-400 text-xs">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-full bg-gold-400/15 flex items-center justify-center
                            font-serif text-gold-600 text-xs font-bold">
                  {{ selectedArticle.authorInitials }}
                </div>
                <span>{{ selectedArticle.author }}</span>
              </div>
              <span>·</span>
              <span>{{ selectedArticle.date }}</span>
              <span>·</span>
              <span>{{ selectedArticle.readTime }} min de lecture</span>
            </div>

            <h2 class="font-serif text-cave-800 text-2xl font-bold leading-snug mb-4">
              {{ selectedArticle.title }}
            </h2>

            <div class="text-cave-600 text-sm leading-relaxed space-y-4">
              <p v-for="(para, i) in selectedArticle.content" :key="i">{{ para }}</p>
            </div>

            <!-- CTA bas d'article -->
            <div class="mt-8 pt-6 border-t border-cave-100 flex items-center justify-between">
              <div class="flex gap-2 flex-wrap">
                <span v-for="tag in selectedArticle.tags" :key="tag"
                      class="text-[0.65rem] border border-cave-100 text-cave-500
                             rounded-full px-3 py-1">
                  {{ tag }}
                </span>
              </div>
              <router-link
                to="/catalogue"
                class="inline-flex items-center gap-1.5 bg-gold-400 hover:bg-gold-300
                       text-cave-800 text-xs font-bold tracking-widest uppercase
                       px-4 py-2.5 rounded-lg no-underline transition-colors"
                @click="selectedArticle = null"
              >
                Explorer notre cave →
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
// 🔌 import { blogService } from '@/services/api'

defineOptions({ name: 'BlogView' })

const activeCategory  = ref('tous')
const currentPage     = ref(1)
const searchQuery     = ref('')
const sidebarEmail    = ref('')
const selectedArticle = ref<any>(null)
const ITEMS_PER_PAGE  = 6

const categories = [
  { key: 'tous',        label: 'Tous',             count: 18 },
  { key: 'degustation', label: 'Dégustation',      count: 6  },
  { key: 'accords',     label: 'Accords Mets',     count: 4  },
  { key: 'region',      label: 'Régions Viticoles',count: 4  },
  { key: 'spiritueux',  label: 'Spiritueux',        count: 4  },
]

const tags = [
  'Bordeaux', 'Bourgogne', 'Whisky', 'Champagne', 'Cognac',
  'Accord mets', 'Service', 'Cave à vins', 'Millésime', 'Tannins',
]

// 🟡 MOCK — articles
// 🔌 Remplacer par : const { data } = await blogService.getAll({ categorie, page })
const allArticles = [
  {
    id: 1, categorie: 'degustation', author: 'Bruno N\'Djoug', authorInitials: 'BN',
    date: '15 Jan 2025', readTime: 8,
    title: 'Comment Déguster un Grand Bordeaux en 5 Étapes',
    excerpt: 'La dégustation d\'un grand Bordeaux est un art qui se maîtrise progressivement. Voici notre guide complet pour apprécier chaque nuance de ces vins d\'exception.',
    cover: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=70&auto=format&fit=crop',
    tags: ['Bordeaux', 'Dégustation', 'Guide'],
    content: [
      'La dégustation d\'un grand Bordeaux commence bien avant de porter le verre à vos lèvres. La première étape est visuelle : examinez la robe du vin en inclinant légèrement le verre devant une surface blanche. Un Bordeaux de qualité présente une robe grenat profond aux reflets rubis ou tuilés selon son âge.',
      'Ensuite vient l\'examen olfactif — le plus riche d\'enseignements. Tournez doucement votre verre pour oxygéner le vin, puis approchez votre nez sans trop plonger dedans. Laissez les arômes venir à vous. Un premier nez révèle souvent les fruits : cassis, mûre, prune. Attendez quelques secondes avant un second nez plus profond qui dévoilera des notes tertiaires de cuir, de tabac, de cèdre ou de truffe.',
      'La mise en bouche est le moment de vérité. Prenez une gorgée modérée et laissez le vin envahir toute votre bouche. Notez l\'attaque (les premières impressions), le milieu de bouche (la texture des tannins, l\'acidité) et la finale (la persistance aromatique). Un grand Bordeaux offre une finale de plusieurs dizaines de secondes.',
      'N\'oubliez pas la température de service : entre 16°C et 18°C pour les rouges. Un vin servi trop chaud perdra en finesse ; trop froid, ses arômes seront bridés.',
    ],
  },
  {
    id: 2, categorie: 'accords', author: 'Carine Mballa', authorInitials: 'CM',
    date: '8 Jan 2025', readTime: 5,
    title: 'Accords Vins & Cuisine Africaine : Nos Meilleures Suggestions',
    excerpt: 'La cuisine camerounaise et africaine regorge de saveurs intenses. Découvrez comment les marier harmonieusement avec les vins de notre sélection.',
    cover: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&q=70&auto=format&fit=crop',
    tags: ['Accords mets', 'Cuisine africaine', 'Conseils'],
    content: [
      'La cuisine africaine, riche en épices et en saveurs prononcées, peut sembler difficile à marier avec le vin. Pourtant, avec les bons choix, l\'accord devient une révélation gastronomique.',
      'Pour le poulet DG ou le poulet braisé : optez pour un rouge de la Vallée du Rhône — un Crozes-Hermitage ou un Côtes-du-Rhône à base de Syrah. Les épices du plat résonnent magnifiquement avec les notes poivrées et les fruits noirs de ce cépage.',
      'Le ndolé, avec ses saveurs amères et sa richesse en protéines, appelle un blanc sec avec du caractère. Un Chablis Premier Cru ou un Mâcon-Villages fera des merveilles grâce à son acidité tranchante.',
      'Pour les grillades et viandes en sauce, un Bordeaux structuré de type Saint-Émilion ou Pomerol, avec ses tannins fondus et ses notes de prune et de chocolat, sera un compagnon idéal.',
    ],
  },
  {
    id: 3, categorie: 'spiritueux', author: 'Bruno N\'Djoug', authorInitials: 'BN',
    date: '2 Jan 2025', readTime: 6,
    title: 'Guide du Whisky : Comprendre les Différences entre Régions',
    excerpt: 'Speyside, Highlands, Islay... Chaque région écossaise produit des whiskies aux personnalités radicalement différentes. Tout savoir pour choisir.',
    cover: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&q=70&auto=format&fit=crop',
    tags: ['Whisky', 'Écosse', 'Guide'],
    content: [
      'L\'Écosse est divisée en cinq grandes régions productrices, chacune imprimant sa marque distinctive sur les whiskies qui y sont distillés.',
      'Le Speyside, région la plus peuplée en distilleries, produit des whiskies généralement fruités, élégants et accessibles. C\'est ici que naissent Glenfiddich, The Macallan ou Balvenie — des références mondiales.',
      'Les Highlands offrent la plus grande diversité, des côtières salées aux expressions florales et mielleuses des Highlands centraux. Dalmore et Glenmorangie en sont les représentants les plus connus.',
      'Islay est la région des amateurs de tourbe. Les whiskies y sont fumés, iodés, marins — une expérience radicale pour les non-initiés. Laphroaig, Lagavulin et Ardbeg y règnent.',
    ],
  },
  {
    id: 4, categorie: 'region', author: 'Carine Mballa', authorInitials: 'CM',
    date: '22 Déc 2024', readTime: 7,
    title: 'Bordeaux vs Bourgogne : Deux Philosophies du Vin',
    excerpt: 'Ces deux régions françaises incarnent deux visions opposées mais également fascinantes du grand vin rouge. Décryptage d\'une rivalité légendaire.',
    cover: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=70&auto=format&fit=crop',
    tags: ['Bordeaux', 'Bourgogne', 'France'],
    content: [
      'Bordeaux et Bourgogne — la rivalité est vieille de plusieurs siècles et passionne les amateurs du monde entier. Mais au fond, de quoi s\'agit-il vraiment ?',
      'Bordeaux, c\'est la puissance, la structure, l\'assemblage. Les châteaux du Médoc mélangent Cabernet Sauvignon et Merlot pour créer des vins capables de traverser des décennies. Les grandes maisons y règnent, avec classification à l\'appui depuis 1855.',
      'La Bourgogne, c\'est le terroir érigé en religion. Un seul cépage — le Pinot Noir en rouge, le Chardonnay en blanc — et une mosaïque de parcelles classées dont la réputation repose sur la notion de « climat ». Ici, c\'est le paysan-vigneron qui prime.',
      'Laquelle choisir ? Impossible de trancher. Bordeaux séduit par sa régularité et sa garde ; Bourgogne enivre par ses nuances insaisissables. Les deux méritent une place dans votre cave.',
    ],
  },
  {
    id: 5, categorie: 'degustation', author: 'Bruno N\'Djoug', authorInitials: 'BN',
    date: '15 Déc 2024', readTime: 4,
    title: 'Comment Bien Conserver ses Bouteilles à Yaoundé',
    excerpt: 'Le climat tropical de Yaoundé est l\'ennemi numéro un du vin. Voici nos conseils pratiques pour préserver vos bouteilles dans les meilleures conditions.',
    cover: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70&auto=format&fit=crop',
    tags: ['Conservation', 'Cave à vins', 'Pratique'],
    content: [
      'La chaleur et l\'humidité de Yaoundé peuvent sérieusement compromettre la qualité de vos vins si vous ne prenez pas les précautions nécessaires.',
      'La règle d\'or : maintenez vos bouteilles entre 12°C et 16°C, à l\'abri de la lumière directe et des vibrations. Un réfrigérateur à vins dédié est l\'investissement le plus sage pour tout amateur sérieux.',
      'Si vous n\'avez pas de cave à vins, optez pour la pièce la plus fraîche de votre maison — souvent une chambre climatisée. Évitez absolument la cuisine et le salon exposés au soleil.',
      'Pour les spiritueux, la conservation est moins critique : l\'alcool les protège naturellement. Gardez-les debout, à l\'abri de la lumière, et refermez bien les bouchons.',
    ],
  },
  {
    id: 6, categorie: 'spiritueux', author: 'Carine Mballa', authorInitials: 'CM',
    date: '5 Déc 2024', readTime: 5,
    title: 'Cognac vs Armagnac : Les Deux Géants de l\'Eau-de-Vie Française',
    excerpt: 'Souvent confondus, Cognac et Armagnac sont deux eaux-de-vie bien distinctes. Voyage dans le Sud-Ouest français pour comprendre leurs différences.',
    cover: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=70&auto=format&fit=crop',
    tags: ['Cognac', 'Armagnac', 'Spiritueux'],
    content: [
      'Le Cognac et l\'Armagnac partagent le même terroir général — le Sud-Ouest de la France — mais divergent sur tout le reste.',
      'Le Cognac, plus connu internationalement, est le fruit d\'une double distillation en alambic charentais. Le résultat est un spiritueux plus léger, plus raffiné, que les grandes maisons comme Hennessy, Rémy Martin ou Martell ont porté aux quatre coins du monde.',
      'L\'Armagnac, plus confidentiel et artisanal, est le produit d\'une distillation continue dans un alambic à armagnac. Plus rustique, plus puissant, il développe des arômes de prune, de truffe et d\'épices que les connaisseurs apprécient pour leur caractère.',
      'Lequel choisir ? Pour une introduction, le Cognac VSOP s\'impose par son équilibre. Pour les aventuriers du goût, un Armagnac millésimé révèle une profondeur inégalée.',
    ],
  },
  {
    id: 7, categorie: 'region', author: 'Bruno N\'Djoug', authorInitials: 'BN',
    date: '25 Nov 2024', readTime: 6,
    title: 'La Champagne : Mythes et Réalités du Vin des Rois',
    excerpt: 'Mousseux, Prosecco, Cava ou vrai Champagne ? On démêle le vrai du faux et vous guide vers les meilleures cuvées pour chaque occasion.',
    cover: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=600&q=70&auto=format&fit=crop',
    tags: ['Champagne', 'France', 'Occasion spéciale'],
    content: [
      'Le Champagne est le seul vin au monde qui peut se passer de la mention de son cépage ou de son millésime pour justifier son prix. Sa réputation est bâtie sur des siècles d\'histoire et une méthode de fabrication unique.',
      'La méthode champenoise implique une double fermentation : la première dans la cuve, la seconde en bouteille — c\'est elle qui crée les fameuses bulles. Aucun autre vin ne peut légalement s\'appeler Champagne s\'il n\'est pas produit dans la région délimitée et selon cette méthode.',
      'Entre les grandes maisons (Moët, Veuve Clicquot, Ruinart) et les récoltants-manipulants confidentiels, les options sont infinies. Pour débuter, un Brut NV d\'une grande maison est une valeur sûre. Pour les connaisseurs, un Blanc de Blancs de petite exploitation révèle le vrai visage du terroir champenois.',
    ],
  },
  {
    id: 8, categorie: 'accords', author: 'Carine Mballa', authorInitials: 'CM',
    date: '18 Nov 2024', readTime: 4,
    title: 'Quel Champagne pour Quel Moment ? Le Guide Complet',
    excerpt: 'Apéritif, mariage, anniversaire ou simple plaisir du quotidien — chaque occasion mérite son Champagne. Voici comment choisir sans se tromper.',
    cover: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&q=70&auto=format&fit=crop',
    tags: ['Champagne', 'Accord mets', 'Occasion'],
    content: [
      'Le Champagne Brut sans année (NV) est le couteau suisse de l\'apéritif. Frais, vif, accessible — il accompagne aussi bien les petits fours que la conversation.',
      'Pour un repas gastronomique, un Blanc de Blancs (100% Chardonnay) apportera une minéralité et une finesse incomparables avec les poissons et les crustacés. Le Dom Pérignon ou le Salon sont des références incontournables.',
      'Pour un mariage ou un anniversaire mémorable, un Millésimé s\'impose. Il porte en lui l\'histoire d\'une année exceptionnelle et se bonifie encore quelques années en cave.',
    ],
  },
]

const featuredArticle = allArticles[0]
const popularArticles = allArticles.slice(0, 4)

const filteredArticles = computed(() => {
  let result = allArticles.filter(a => a.id !== featuredArticle.id)
  if (activeCategory.value !== 'tous')
    result = result.filter(a => a.categorie === activeCategory.value)
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q))
    )
  }
  return result
})

const totalPages     = computed(() => Math.ceil(filteredArticles.value.length / ITEMS_PER_PAGE))
const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * ITEMS_PER_PAGE
  return filteredArticles.value.slice(start, start + ITEMS_PER_PAGE)
})

watch([activeCategory, searchQuery], () => { currentPage.value = 1 })

function openArticle(article: any) {
  selectedArticle.value = article
  document.body.style.overflow = 'hidden'
}
watch(selectedArticle, (val) => {
  if (!val) document.body.style.overflow = ''
})

function subscribeNewsletter() {
  if (!sidebarEmail.value.trim()) return
  // 🔌 newsletterService.subscribe(sidebarEmail.value)
  alert(`✓ Merci ! Vous êtes abonné(e) avec ${sidebarEmail.value}`)
  sidebarEmail.value = ''
}
</script>