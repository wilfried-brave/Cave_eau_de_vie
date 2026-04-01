<template>
  <div class="bg-cave-50 font-sans overflow-x-hidden">

    <!-- ══════════════════════════════════════════════════════
         HERO — fullscreen cinématique avec parallaxe douce
    ══════════════════════════════════════════════════════ -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">

      <!-- Fond sombre avec image Unsplash cave/vins -->
      <div
        class="absolute inset-0 bg-cave-800"
        :style="{ transform: `translateY(${scrollY * 0.3}px)` }"
      >
        <!-- Image de fond (Unsplash libre de droits — cave à vins) -->
        <img
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1800&q=80&auto=format&fit=crop"
          alt="Cave à vins"
          class="w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <!-- Overlay dégradé luxe -->
        <div class="absolute inset-0 bg-gradient-to-b from-cave-900/80 via-cave-900/50 to-cave-900/90" />
        <!-- Grain texture subtile -->
        <div class="absolute inset-0 opacity-[0.03]"
             style="background-image:url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E');background-size:200px" />
      </div>

      <!-- Ligne dorée déco gauche -->
      <div class="absolute left-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold-400/60 to-transparent hidden lg:block" />

      <!-- Contenu hero -->
      <div class="relative z-10 max-w-screen-xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">

        <!-- Texte gauche -->
        <div>
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 border border-gold-400/40 bg-gold-400/8
                      rounded-full px-4 py-1.5 mb-8"
               :class="heroVisible ? 'animate-[fadeDown_0.6s_ease_forwards]' : 'opacity-0'">
            <span class="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span class="text-gold-300 text-xs tracking-[0.2em] uppercase font-medium">
              Sélection Exclusive · Yaoundé
            </span>
          </div>

          <!-- Titre principal -->
          <h1
            class="font-serif text-white leading-[1.1] mb-6"
            :class="heroVisible ? 'animate-[slideUp_0.7s_0.1s_ease_forwards]' : 'opacity-0'"
          >
            <span class="block text-5xl lg:text-7xl font-bold">L'Art des</span>
            <span class="block text-5xl lg:text-7xl font-bold text-gold-400 italic">Grands Vins</span>
            <span class="block text-4xl lg:text-5xl font-normal text-white/80 mt-1">& Spiritueux Rares</span>
          </h1>

          <!-- Sous-titre -->
          <p
            class="text-cave-200 text-lg leading-relaxed mb-10 max-w-xl font-light"
            :class="heroVisible ? 'animate-[slideUp_0.7s_0.2s_ease_forwards]' : 'opacity-0'"
          >
            Plus de <span class="text-gold-400 font-medium">500 références</span> soigneusement
            sélectionnées — Bordeaux, Bourgogne, Single Malt, Cognac. Livrés partout au Cameroun,
            dans leur écrin de prestige.
          </p>

          <!-- CTA buttons -->
          <div
            class="flex flex-wrap gap-4"
            :class="heroVisible ? 'animate-[slideUp_0.7s_0.3s_ease_forwards]' : 'opacity-0'"
          >
            <router-link
              to="/catalogue"
              class="group inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300
                     text-cave-800 font-semibold text-sm tracking-widest uppercase
                     px-8 py-4 rounded no-underline transition-all duration-300
                     hover:shadow-[0_0_32px_rgba(201,169,110,0.4)]"
            >
              Explorer la Cave
              <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </router-link>
            <router-link
              to="/coffrets"
              class="inline-flex items-center gap-2 border border-white/30 text-white
                     hover:border-gold-400 hover:text-gold-400 font-medium text-sm
                     tracking-widest uppercase px-8 py-4 rounded no-underline
                     transition-all duration-300"
            >
              Offrir un Coffret
            </router-link>
          </div>

          <!-- Stats rapides -->
          <div
            class="flex gap-8 mt-12 pt-8 border-t border-white/10"
            :class="heroVisible ? 'animate-[slideUp_0.7s_0.4s_ease_forwards]' : 'opacity-0'"
          >
            <div v-for="stat in heroStats" :key="stat.label" class="text-center">
              <p class="font-serif text-gold-400 text-2xl font-bold">{{ stat.value }}</p>
              <p class="text-cave-400 text-xs tracking-widest uppercase mt-0.5">{{ stat.label }}</p>
            </div>
          </div>
        </div>

        <!-- Carte produit vedette droite -->
        <div class="hidden lg:flex justify-center items-center">
          <div class="relative">
            <!-- Halo doré -->
            <div class="absolute inset-0 bg-gold-400/10 rounded-2xl blur-3xl scale-110" />

            <!-- Carte -->
            <div class="relative bg-cave-700/80 border border-gold-400/25 rounded-2xl
                        p-6 w-72 backdrop-blur-sm group hover:border-gold-400/50
                        transition-all duration-500 hover:-translate-y-2
                        hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <!-- Image bouteille -->
              <div class="bg-gradient-to-b from-cave-600 to-cave-700 rounded-xl h-48
                          flex items-center justify-center mb-5 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=80&auto=format&fit=crop"
                  alt="Château Margaux"
                  class="h-44 object-contain opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <span class="absolute top-3 left-3 bg-wine text-white text-xs font-bold
                             tracking-widest uppercase px-3 py-1 rounded">
                  Coup de cœur
                </span>
              </div>
              <p class="text-cave-400 text-[0.65rem] tracking-[0.15em] uppercase mb-1">
                Bordeaux · France
              </p>
              <h3 class="font-serif text-gold-200 text-lg font-semibold leading-tight mb-1">
                Château Margaux<br>Premier Cru
              </h3>
              <p class="text-cave-400 text-xs mb-4">Millésime 2018 · 75cl</p>
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-gold-400 text-xl font-bold">85 000</span>
                  <span class="text-cave-400 text-xs ml-1">FCFA</span>
                </div>
                <button
                  @click="addToCart({ id: 1, name: 'Château Margaux', price: 85000 })"
                  class="bg-gold-400 hover:bg-gold-300 text-cave-800 text-xs font-bold
                         tracking-widest uppercase px-4 py-2 rounded border-none
                         cursor-pointer transition-colors duration-200"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span class="text-cave-400 text-xs tracking-widest uppercase">Découvrir</span>
        <div class="w-px h-8 bg-gradient-to-b from-cave-400 to-transparent" />
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         BANDE LIVRAISON
    ══════════════════════════════════════════════════════ -->
    <div class="bg-gold-400 py-3 overflow-hidden">
      <div class="flex gap-16 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
        <span v-for="n in 6" :key="n" class="text-cave-800 text-xs font-semibold tracking-widest uppercase shrink-0">
          🚚 Livraison Yaoundé &amp; Douala &nbsp;·&nbsp;
          📦 Emballage Cadeau &nbsp;·&nbsp;
          📱 MTN Money &amp; Orange Money &nbsp;·&nbsp;
          🔒 Paiement Sécurisé &nbsp;·&nbsp;
        </span>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════
         CATÉGORIES — grille visuelle avec images
    ══════════════════════════════════════════════════════ -->
    <section class="py-20 px-8 max-w-screen-xl mx-auto">
      <div class="text-center mb-12">
        <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-3">Notre sélection</p>
        <h2 class="font-serif text-cave-800 text-4xl font-bold">Explorer par Catégorie</h2>
        <div class="w-16 h-px bg-gold-400 mx-auto mt-4" />
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <router-link
          v-for="(cat, i) in categories"
          :key="cat.slug"
          :to="`/catalogue?type=${cat.slug}`"
          class="group relative overflow-hidden rounded-xl no-underline"
          :class="i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''"
          :style="{ height: i === 0 ? '420px' : '200px' }"
        >
          <!-- Image -->
          <img
            :src="cat.image"
            :alt="cat.label"
            class="absolute inset-0 w-full h-full object-cover transition-transform
                   duration-700 group-hover:scale-110"
          />
          <!-- Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-cave-900/90 via-cave-900/30 to-transparent
                      group-hover:from-cave-900/70 transition-all duration-300" />
          <!-- Contenu -->
          <div class="absolute bottom-0 left-0 right-0 p-5">
            <span class="text-gold-400 text-2xl mb-2 block">{{ cat.icon }}</span>
            <h3 class="font-serif text-white text-xl font-semibold group-hover:text-gold-300
                       transition-colors duration-200">
              {{ cat.label }}
            </h3>
            <p class="text-cave-300 text-sm mt-1 opacity-0 group-hover:opacity-100
                      translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              {{ cat.count }} références →
            </p>
          </div>
        </router-link>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         PRODUITS VEDETTES — grille cards
    ══════════════════════════════════════════════════════ -->
    <section class="py-16 px-8 bg-cave-800">
      <div class="max-w-screen-xl mx-auto">
        <!-- Header -->
        <div class="flex items-end justify-between mb-10">
          <div>
            <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-2">À ne pas manquer</p>
            <h2 class="font-serif text-white text-4xl font-bold">Coups de Cœur</h2>
          </div>
          <router-link
            to="/catalogue"
            class="hidden lg:flex items-center gap-2 text-gold-400 hover:text-gold-300
                   text-sm tracking-widest uppercase no-underline transition-colors duration-200 group"
          >
            Tout voir
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </router-link>
        </div>

        <!-- Filtres rapides -->
        <div class="flex gap-2 flex-wrap mb-8">
          <button
            v-for="f in filters"
            :key="f.key"
            @click="activeFilter = f.key"
            class="px-5 py-2 rounded-full text-xs tracking-widest uppercase font-medium
                   border transition-all duration-200 cursor-pointer"
            :class="activeFilter === f.key
              ? 'bg-gold-400 text-cave-800 border-gold-400'
              : 'border-cave-600 text-cave-400 hover:border-gold-400/50 hover:text-gold-400 bg-transparent'"
          >
            {{ f.label }}
          </button>
        </div>

        <!-- Grille produits -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="group bg-cave-700 border border-cave-600 hover:border-gold-400/40
                   rounded-xl overflow-hidden cursor-pointer transition-all duration-300
                   hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            @click="goToProduct(product.id)"
          >
            <!-- Image -->
            <div class="relative overflow-hidden" style="height: 180px;">
              <img
                :src="product.image"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <!-- Badge -->
              <span
                v-if="product.badge"
                class="absolute top-3 left-3 text-white text-[0.6rem] font-bold
                       tracking-widest uppercase px-2.5 py-1 rounded"
                :class="product.badge === 'Nouveau' ? 'bg-cave-800' : 'bg-wine'"
              >{{ product.badge }}</span>
              <!-- Favori -->
              <button
                class="absolute top-3 right-3 w-7 h-7 rounded-full bg-cave-900/60
                       flex items-center justify-center opacity-0 group-hover:opacity-100
                       transition-all duration-200 border-none cursor-pointer
                       hover:bg-cave-800"
                @click.stop="toggleFavorite(product.id)"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            <!-- Infos -->
            <div class="p-4">
              <p class="text-cave-500 text-[0.62rem] tracking-[0.12em] uppercase mb-1">
                {{ product.region }}
              </p>
              <h3 class="font-serif text-gold-200 text-[0.95rem] font-semibold leading-snug mb-1
                         group-hover:text-gold-400 transition-colors duration-200">
                {{ product.name }}
              </h3>
              <p class="text-cave-500 text-xs mb-3">{{ product.detail }}</p>

              <!-- Étoiles -->
              <div class="flex items-center gap-1 mb-3">
                <span v-for="s in 5" :key="s" class="text-xs"
                      :class="s <= product.stars ? 'text-gold-400' : 'text-cave-600'">★</span>
                <span class="text-cave-500 text-[0.65rem] ml-1">({{ product.reviews }})</span>
              </div>

              <div class="flex items-center justify-between">
                <div>
                  <span v-if="product.oldPrice" class="text-cave-500 text-xs line-through mr-1">
                    {{ formatPrice(product.oldPrice) }}
                  </span>
                  <span class="text-white font-bold text-base">{{ formatPrice(product.price) }}</span>
                  <span class="text-cave-500 text-xs ml-1">FCFA</span>
                </div>
                <button
                  @click.stop="addToCart(product)"
                  class="bg-gold-400 hover:bg-gold-300 text-cave-800 text-[0.65rem]
                         font-bold tracking-widest uppercase px-3 py-1.5 rounded
                         border-none cursor-pointer transition-colors duration-200
                         flex items-center gap-1"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  Panier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         SECTION PROMO — pleine largeur avec image
    ══════════════════════════════════════════════════════ -->
    <section class="relative overflow-hidden py-24">
      <img
        src="https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1800&q=80&auto=format&fit=crop"
        alt="Champagne"
        class="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-cave-800 via-cave-800/90 to-transparent" />

      <div class="relative z-10 max-w-screen-xl mx-auto px-8">
        <div class="max-w-xl">
          <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-4">Offre exclusive</p>
          <h2 class="font-serif text-white text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Livraison<br>
            <span class="text-gold-400">Offerte</span> dès<br>
            50 000 FCFA
          </h2>
          <p class="text-cave-300 text-base leading-relaxed mb-8">
            Commandez depuis Yaoundé ou Douala et profitez de la livraison gratuite,
            d'un emballage cadeau soigné et du paiement en toute sécurité par Mobile Money.
          </p>
          <div class="flex flex-wrap gap-4">
            <router-link
              to="/catalogue?sort=promo"
              class="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300
                     text-cave-800 font-semibold text-sm tracking-widest uppercase
                     px-8 py-4 rounded no-underline transition-colors duration-200"
            >
              Voir les Promotions
            </router-link>
            <router-link
              to="/livraison"
              class="inline-flex items-center gap-2 border border-white/30
                     text-white hover:border-gold-400 hover:text-gold-400
                     font-medium text-sm tracking-widest uppercase px-8 py-4
                     rounded no-underline transition-all duration-200"
            >
              Infos Livraison
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         NOUVEAUTÉS — scroll horizontal
    ══════════════════════════════════════════════════════ -->
    <section class="py-16 px-8">
      <div class="max-w-screen-xl mx-auto">
        <div class="flex items-end justify-between mb-8">
          <div>
            <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-2">Arrivées récentes</p>
            <h2 class="font-serif text-cave-800 text-3xl font-bold">Nouveautés</h2>
          </div>
          <router-link to="/catalogue?sort=nouveau"
            class="text-gold-600 hover:text-gold-500 text-sm tracking-widest uppercase no-underline transition-colors">
            Voir tout →
          </router-link>
        </div>

        <!-- Scroll horizontal -->
        <div class="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory
                    scrollbar-thin scrollbar-track-cave-100 scrollbar-thumb-gold-300">
          <div
            v-for="item in nouveautes"
            :key="item.id"
            class="shrink-0 snap-start w-52 bg-white border border-cave-100
                   hover:border-gold-400/40 rounded-xl overflow-hidden cursor-pointer
                   transition-all duration-300 hover:-translate-y-1
                   hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)]"
            @click="goToProduct(item.id)"
          >
            <div class="h-36 overflow-hidden">
              <img :src="item.image" :alt="item.name"
                   class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-3">
              <p class="text-cave-400 text-[0.6rem] tracking-widest uppercase">{{ item.type }}</p>
              <h4 class="font-serif text-cave-700 text-sm font-semibold leading-snug mt-0.5">{{ item.name }}</h4>
              <p class="text-gold-600 font-bold text-sm mt-2">{{ formatPrice(item.price) }} <span class="text-cave-400 text-xs font-normal">FCFA</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         AVANTAGES — 4 pilliers
    ══════════════════════════════════════════════════════ -->
    <section class="py-16 bg-cave-50 border-y border-cave-100">
      <div class="max-w-screen-xl mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="avantage in avantages" :key="avantage.title"
             class="text-center group">
          <div class="w-14 h-14 rounded-full bg-gold-400/10 flex items-center justify-center
                      mx-auto mb-4 group-hover:bg-gold-400/20 transition-colors duration-200">
            <span class="text-2xl">{{ avantage.icon }}</span>
          </div>
          <h3 class="font-serif text-cave-700 text-base font-semibold mb-2">{{ avantage.title }}</h3>
          <p class="text-cave-500 text-sm leading-relaxed">{{ avantage.desc }}</p>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         TÉMOIGNAGES
    ══════════════════════════════════════════════════════ -->
    <section class="py-20 px-8 bg-cave-800 overflow-hidden">
      <div class="max-w-screen-xl mx-auto">
        <div class="text-center mb-12">
          <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-3">Ce qu'ils disent</p>
          <h2 class="font-serif text-white text-4xl font-bold">Nos Clients Parlent</h2>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="t in temoignages"
            :key="t.name"
            class="bg-cave-700/60 border border-cave-600 hover:border-gold-400/30
                   rounded-xl p-6 transition-all duration-300"
          >
            <!-- Étoiles -->
            <div class="flex gap-1 mb-4">
              <span v-for="s in 5" :key="s" class="text-gold-400 text-sm">★</span>
            </div>
            <p class="text-cave-300 text-sm leading-relaxed italic mb-5">
              "{{ t.text }}"
            </p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gold-400/20 flex items-center justify-center
                          font-serif text-gold-400 font-bold text-sm">
                {{ t.initials }}
              </div>
              <div>
                <p class="text-white text-sm font-medium">{{ t.name }}</p>
                <p class="text-cave-500 text-xs">{{ t.city }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         INSTAGRAM / GALERIE
    ══════════════════════════════════════════════════════ -->
    <section class="py-16 px-8">
      <div class="max-w-screen-xl mx-auto">
        <div class="text-center mb-8">
          <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-2">@eaudevie_cave</p>
          <h2 class="font-serif text-cave-800 text-3xl font-bold">Notre Univers</h2>
        </div>

        <div class="grid grid-cols-3 lg:grid-cols-6 gap-2">
          <div
            v-for="img in galerie"
            :key="img.src"
            class="relative overflow-hidden rounded-lg aspect-square group cursor-pointer"
          >
            <img :src="img.src" :alt="img.alt"
                 class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div class="absolute inset-0 bg-cave-900/50 opacity-0 group-hover:opacity-100
                        transition-opacity duration-300 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="white"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Toast notification panier -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="showToast"
        class="fixed bottom-6 right-6 z-50 bg-cave-800 border border-gold-400/40
               text-white text-sm px-5 py-3 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]
               flex items-center gap-3"
      >
        <span class="text-gold-400 text-base">✓</span>
        Produit ajouté au panier !
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart.js'

const router    = useRouter()
const cartStore = useCartStore()

// ── Scroll parallaxe ────────────────────────────────────────
const scrollY     = ref(0)
const heroVisible = ref(false)
const showToast   = ref(false)

const onScroll = () => { scrollY.value = window.scrollY }
onMounted(() => {
  window.addEventListener('scroll', onScroll)
  setTimeout(() => { heroVisible.value = true }, 100)
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

// ── Filtres produits ────────────────────────────────────────
const activeFilter = ref('tous')
const filters = [
  { key: 'tous',      label: 'Tous' },
  { key: 'vins',      label: 'Vins' },
  { key: 'spiritueux', label: 'Spiritueux' },
  { key: 'champagne', label: 'Champagnes' },
]

// ── Helpers ─────────────────────────────────────────────────
function formatPrice(n: number) {
  return new Intl.NumberFormat('fr-CM').format(n)
}
function goToProduct(id: number) {
  router.push(`/produit/${id}`)
}
function addToCart(product: any) {
  cartStore.addItem(product)
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}
function toggleFavorite(id: number) {
  // 🔌 userService.addFavorite(id)
  console.log('Favoris :', id)
}

// ── Données statiques (Mock) ─────────────────────────────────
// 🔌 Remplacer par : productService.getFeatured() / getNew()

const heroStats = [
  { value: '500+', label: 'Références' },
  { value: '12+', label: 'Pays' },
  { value: '48h', label: 'Livraison' },
  { value: '100%', label: 'Authentique' },
]

const categories = [
  {
    slug: 'rouge', label: 'Vins Rouges', icon: '🍷', count: 142,
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80&auto=format&fit=crop',
  },
  {
    slug: 'champagne', label: 'Champagnes', icon: '🥂', count: 48,
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'whisky', label: 'Whiskies', icon: '🥃', count: 87,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'cognac', label: 'Cognacs', icon: '✨', count: 35,
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'blanc', label: 'Vins Blancs', icon: '🌿', count: 98,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop',
  },
]

const products = [
  { id: 1, name: 'Château Margaux Premier Cru', region: 'Bordeaux · France', detail: 'Millésime 2018 · 75cl', price: 85000, oldPrice: 95000, stars: 5, reviews: 24, badge: 'Promo', category: 'vins', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80&auto=format&fit=crop' },
  { id: 2, name: 'Glenfiddich 18 ans Single Malt', region: 'Speyside · Écosse', detail: '70cl · 40% vol.', price: 62000, stars: 5, reviews: 18, badge: 'Nouveau', category: 'spiritueux', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=80&auto=format&fit=crop' },
  { id: 3, name: 'Moët & Chandon Impérial Brut', region: 'Champagne · France', detail: '75cl · Brut NV', price: 38000, stars: 4, reviews: 31, badge: null, category: 'champagne', image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=80&auto=format&fit=crop' },
  { id: 4, name: 'Hennessy VS Cognac', region: 'Cognac · France', detail: '70cl · 40% vol.', price: 28000, oldPrice: 32000, stars: 4, reviews: 42, badge: 'Promo', category: 'spiritueux', image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=80&auto=format&fit=crop' },
  { id: 5, name: 'Pouilly-Fumé Dagueneau', region: 'Loire · France', detail: 'Millésime 2020 · 75cl', price: 45000, stars: 5, reviews: 12, badge: 'Nouveau', category: 'vins', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80&auto=format&fit=crop' },
  { id: 6, name: 'Dom Pérignon Vintage', region: 'Champagne · France', detail: '2013 · 75cl', price: 145000, stars: 5, reviews: 8, badge: null, category: 'champagne', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&auto=format&fit=crop' },
  { id: 7, name: 'Macallan 12 ans Sherry', region: 'Speyside · Écosse', detail: '70cl · 43% vol.', price: 55000, stars: 5, reviews: 29, badge: null, category: 'spiritueux', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=80&auto=format&fit=crop&crop=center' },
  { id: 8, name: 'Côte de Nuits Pinot Noir', region: 'Bourgogne · France', detail: 'Millésime 2019 · 75cl', price: 68000, stars: 4, reviews: 15, badge: null, category: 'vins', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80&auto=format&fit=crop&crop=right' },
]

const filteredProducts = computed(() => {
  if (activeFilter.value === 'tous') return products
  const map: Record<string, string[]> = {
    vins: ['vins'],
    spiritueux: ['spiritueux'],
    champagne: ['champagne'],
  }
  return products.filter(p => map[activeFilter.value]?.includes(p.category))
})

const nouveautes = [
  { id: 9,  name: 'Rhum Clément XO', type: 'Rhum · Martinique', price: 48000, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=300&q=80&auto=format&fit=crop' },
  { id: 10, name: 'Hendrick\'s Gin', type: 'Gin · Écosse', price: 28000, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80&auto=format&fit=crop' },
  { id: 11, name: 'Ruinart Blanc de Blancs', type: 'Champagne · France', price: 52000, image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=300&q=80&auto=format&fit=crop' },
  { id: 12, name: 'Sancerre Rouge H. Bourgeois', type: 'Vin · Loire', price: 32000, image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=300&q=80&auto=format&fit=crop' },
  { id: 13, name: 'Rémy Martin VSOP', type: 'Cognac · France', price: 35000, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&q=80&auto=format&fit=crop' },
  { id: 14, name: 'Johnnie Walker Blue', type: 'Whisky · Écosse', price: 95000, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=300&q=80&auto=format&fit=crop' },
]

const avantages = [
  { icon: '🍷', title: 'Sélection d\'Exception', desc: 'Chaque bouteille est choisie par notre expert pour sa qualité et son authenticité.' },
  { icon: '🚚', title: 'Livraison Rapide', desc: 'Yaoundé & Douala en 24-48h. Emballage sécurisé et discret.' },
  { icon: '📱', title: 'Paiement Facile', desc: 'MTN Money, Orange Money, Visa/Mastercard — votre choix.' },
  { icon: '🎁', title: 'Coffrets Cadeaux', desc: 'Emballage cadeau soigné disponible pour toutes vos commandes.' },
]

const temoignages = [
  { name: 'Jean-Paul Essomba', city: 'Yaoundé', initials: 'JE', text: 'Service impeccable ! J\'ai commandé une caisse de Bordeaux pour un événement d\'entreprise. Livraison dans les délais, emballage parfait.' },
  { name: 'Marie-Claire Ngono', city: 'Douala', initials: 'MN', text: 'La meilleure sélection de vins que j\'ai trouvée au Cameroun. Le Glenfiddich était exceptionnel, rapport qualité-prix excellent.' },
  { name: 'David Atangana', city: 'Yaoundé', initials: 'DA', text: 'J\'offre régulièrement des coffrets à mes clients. Eau de Vie est ma référence — professionnel, ponctuel, et les produits sont authentiques.' },
]

const galerie = [
  { src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&q=70&auto=format&fit=crop', alt: 'Cave' },
  { src: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=300&q=70&auto=format&fit=crop', alt: 'Vin rouge' },
  { src: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=300&q=70&auto=format&fit=crop', alt: 'Whisky' },
  { src: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=300&q=70&auto=format&fit=crop', alt: 'Champagne' },
  { src: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=300&q=70&auto=format&fit=crop', alt: 'Cognac' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=70&auto=format&fit=crop', alt: 'Blanc' },
]
</script>

<style scoped>
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>