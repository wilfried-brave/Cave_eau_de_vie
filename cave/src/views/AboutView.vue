<template>
  <div class="bg-cave-50 font-sans overflow-x-hidden">

    <!-- ══════════════════════════════════════════════════════
         HERO À PROPOS — cinématique
    ══════════════════════════════════════════════════════ -->
    <section class="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1800&q=80&auto=format&fit=crop"
        alt="Notre cave"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-cave-900 via-cave-900/60 to-cave-900/20" />

      <!-- Déco ligne gauche -->
      <div class="absolute left-8 top-16 bottom-16 w-px bg-gradient-to-b from-transparent via-gold-400/50 to-transparent hidden lg:block" />

      <div class="relative z-10 max-w-screen-xl mx-auto px-8 pb-16 w-full">
        <p class="text-gold-400 text-xs tracking-[0.3em] uppercase mb-4
                  animate-[fadeDown_0.6s_ease_forwards]">
          Notre Histoire
        </p>
        <h1 class="font-serif text-white text-5xl lg:text-7xl font-bold leading-tight
                   animate-[slideUp_0.7s_0.1s_ease_forwards]">
          L'Art de Bien<br>
          <span class="text-gold-400 italic">Choisir</span> son Vin
        </h1>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         INTRO — texte éditorial
    ══════════════════════════════════════════════════════ -->
    <section class="py-20 px-8">
      <div class="max-w-screen-xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <!-- Texte -->
        <div>
          <div class="w-12 h-px bg-gold-400 mb-8" />
          <h2 class="font-serif text-cave-800 text-3xl lg:text-4xl font-bold leading-tight mb-6">
            Née de la passion,<br>
            guidée par <span class="text-gold-600 italic">l'excellence</span>
          </h2>
          <p class="text-cave-600 text-base leading-relaxed mb-5">
            Cave Eau de Vie est née d'une conviction simple : les Camerounais méritent d'accéder
            aux plus grandes bouteilles du monde, sans compromis sur l'authenticité ni
            sur le service.
          </p>
          <p class="text-cave-600 text-base leading-relaxed mb-5">
            Fondée à Yaoundé, notre maison sélectionne chaque référence avec le même soin
            qu'un sommelier étoilé — en privilégiant les domaines emblématiques, les millésimes
            d'exception et les producteurs artisanaux que le monde entier s'arrache.
          </p>
          <p class="text-cave-600 text-base leading-relaxed">
            Aujourd'hui, nous sommes fiers de proposer plus de <strong class="text-cave-800">500 références</strong>
            issues de <strong class="text-cave-800">12 pays</strong>, livrées dans leur écrin de prestige
            partout au Cameroun.
          </p>

          <!-- Signature -->
          <div class="mt-8 flex items-center gap-4 pt-6 border-t border-cave-100">
            <div class="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center
                        font-serif text-gold-600 font-bold">BN</div>
            <div>
              <p class="font-serif text-cave-800 font-semibold">Bruno N'Djoug</p>
              <p class="text-cave-500 text-sm">Fondateur & Directeur de Cave</p>
            </div>
          </div>
        </div>

        <!-- Image -->
        <div class="relative">
          <div class="absolute -top-4 -right-4 w-full h-full border border-gold-400/30 rounded-2xl" />
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80&auto=format&fit=crop"
            alt="Notre cave à vins"
            class="relative rounded-2xl w-full h-80 lg:h-96 object-cover"
          />
          <!-- Badge flottant -->
          <div class="absolute -bottom-5 -left-5 bg-cave-800 border border-gold-400/30
                      rounded-xl px-5 py-4 shadow-xl">
            <p class="font-serif text-gold-400 text-2xl font-bold">500+</p>
            <p class="text-cave-400 text-xs tracking-widest uppercase">Références</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         CHIFFRES CLÉS
    ══════════════════════════════════════════════════════ -->
    <section class="py-16 bg-cave-800">
      <div class="max-w-screen-xl mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="chiffre in chiffres"
          :key="chiffre.label"
          class="text-center border-r border-cave-600 last:border-0 px-4"
        >
          <p class="font-serif text-gold-400 text-4xl font-bold mb-2">{{ chiffre.value }}</p>
          <p class="text-cave-300 text-sm tracking-widest uppercase">{{ chiffre.label }}</p>
          <p class="text-cave-500 text-xs mt-1">{{ chiffre.sub }}</p>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         NOTRE HISTOIRE — timeline
    ══════════════════════════════════════════════════════ -->
    <section class="py-20 px-8">
      <div class="max-w-screen-xl mx-auto">
        <div class="text-center mb-14">
          <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-3">Notre parcours</p>
          <h2 class="font-serif text-cave-800 text-4xl font-bold">Une Aventure Exigeante</h2>
          <div class="w-16 h-px bg-gold-400 mx-auto mt-4" />
        </div>

        <!-- Timeline verticale -->
        <div class="relative">
          <!-- Ligne centrale -->
          <div class="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/50 via-gold-400/30 to-transparent hidden lg:block" />

          <div class="flex flex-col gap-12">
            <div
              v-for="(event, i) in timeline"
              :key="event.year"
              class="relative lg:grid lg:grid-cols-2 gap-16 items-center"
              :class="i % 2 === 0 ? '' : 'lg:direction-rtl'"
            >
              <!-- Contenu -->
              <div
                class="bg-white border border-cave-100 hover:border-gold-400/30
                       rounded-2xl p-8 shadow-sm hover:shadow-md
                       transition-all duration-300 group"
                :class="i % 2 === 0 ? 'lg:text-right' : 'lg:col-start-2'"
              >
                <span class="inline-block bg-gold-400/10 text-gold-600 text-xs font-bold
                             tracking-[0.15em] uppercase px-3 py-1 rounded-full mb-4">
                  {{ event.year }}
                </span>
                <h3 class="font-serif text-cave-800 text-xl font-bold mb-3
                           group-hover:text-gold-600 transition-colors duration-200">
                  {{ event.title }}
                </h3>
                <p class="text-cave-500 text-sm leading-relaxed">{{ event.desc }}</p>
              </div>

              <!-- Point central -->
              <div class="absolute left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full
                          bg-gold-400 border-4 border-cave-50 shadow-md hidden lg:block" />

              <!-- Espace côté opposé -->
              <div :class="i % 2 === 0 ? '' : 'lg:col-start-1 lg:row-start-1'" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         NOS VALEURS — cartes visuelles
    ══════════════════════════════════════════════════════ -->
    <section class="py-16 bg-cave-800">
      <div class="max-w-screen-xl mx-auto px-8">
        <div class="text-center mb-12">
          <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-3">Ce qui nous guide</p>
          <h2 class="font-serif text-white text-4xl font-bold">Nos Valeurs</h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="valeur in valeurs"
            :key="valeur.title"
            class="group relative overflow-hidden rounded-2xl cursor-pointer"
            style="height: 280px"
          >
            <img :src="valeur.image" :alt="valeur.title"
                 class="absolute inset-0 w-full h-full object-cover transition-transform
                        duration-700 group-hover:scale-110" />
            <div class="absolute inset-0 bg-gradient-to-t from-cave-900/95 via-cave-900/50 to-transparent" />
            <div class="absolute inset-0 p-6 flex flex-col justify-end">
              <span class="text-3xl mb-3 block">{{ valeur.icon }}</span>
              <h3 class="font-serif text-white text-xl font-bold mb-2
                         group-hover:text-gold-400 transition-colors duration-200">
                {{ valeur.title }}
              </h3>
              <p class="text-cave-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100
                        translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                {{ valeur.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         ÉQUIPE
    ══════════════════════════════════════════════════════ -->
    <section class="py-20 px-8">
      <div class="max-w-screen-xl mx-auto">
        <div class="text-center mb-12">
          <p class="text-gold-400 text-xs tracking-[0.25em] uppercase mb-3">Les artisans de la qualité</p>
          <h2 class="font-serif text-cave-800 text-4xl font-bold">Notre Équipe</h2>
          <div class="w-16 h-px bg-gold-400 mx-auto mt-4" />
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="membre in equipe"
            :key="membre.name"
            class="text-center group"
          >
            <!-- Photo -->
            <div class="relative w-32 h-32 mx-auto mb-5">
              <div class="absolute inset-0 rounded-full bg-gradient-to-br from-gold-400/30 to-transparent
                          group-hover:from-gold-400/50 transition-all duration-300" />
              <img
                :src="membre.photo"
                :alt="membre.name"
                class="w-full h-full rounded-full object-cover border-2 border-gold-400/20
                       group-hover:border-gold-400/60 transition-all duration-300"
              />
            </div>
            <h3 class="font-serif text-cave-800 text-lg font-semibold mb-1 group-hover:text-gold-600 transition-colors">
              {{ membre.name }}
            </h3>
            <p class="text-gold-600 text-xs tracking-widest uppercase mb-3">{{ membre.role }}</p>
            <p class="text-cave-500 text-sm leading-relaxed">{{ membre.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         CTA FINAL — invitation à explorer
    ══════════════════════════════════════════════════════ -->
    <section class="relative py-24 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=1800&q=80&auto=format&fit=crop"
        alt="Champagne"
        class="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div class="absolute inset-0 bg-cave-800" style="opacity:0.85" />

      <div class="relative z-10 max-w-screen-xl mx-auto px-8 text-center">
        <p class="text-gold-400 text-xs tracking-[0.3em] uppercase mb-4">Prêt à découvrir ?</p>
        <h2 class="font-serif text-white text-4xl lg:text-5xl font-bold leading-tight mb-6">
          Explorez Notre Cave
        </h2>
        <p class="text-cave-300 text-base leading-relaxed mb-10 max-w-lg mx-auto">
          Des vins d'exception, des spiritueux rares, des coffrets cadeaux mémorables.
          Tout ce qu'il faut pour vos moments précieux.
        </p>
        <div class="flex flex-wrap gap-4 justify-center">
          <router-link
            to="/catalogue"
            class="group inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300
                   text-cave-800 font-semibold text-sm tracking-widest uppercase
                   px-10 py-4 rounded no-underline transition-all duration-300
                   hover:shadow-[0_0_32px_rgba(201,169,110,0.3)]"
          >
            Voir le Catalogue
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </router-link>
          <router-link
            to="/contact"
            class="inline-flex items-center gap-2 border border-white/30 text-white
                   hover:border-gold-400 hover:text-gold-400 font-medium text-sm
                   tracking-widest uppercase px-10 py-4 rounded no-underline
                   transition-all duration-300"
          >
            Nous Contacter
          </router-link>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'AboutView' })

const chiffres = [
  { value: '2019', label: 'Fondée en', sub: 'Yaoundé, Cameroun' },
  { value: '500+', label: 'Références', sub: 'Vins & spiritueux' },
  { value: '12', label: 'Pays d\'origine', sub: 'France, Écosse, Italie…' },
  { value: '2 000+', label: 'Clients fidèles', sub: 'Yaoundé & Douala' },
]

const timeline = [
  {
    year: '2019',
    title: 'La Naissance d\'une Idée',
    desc: 'Bruno N\'Djoug, de retour de ses études à Bordeaux, constate l\'absence d\'une vraie cave premium au Cameroun. L\'idée de Cave Eau de Vie germe.',
  },
  {
    year: '2020',
    title: 'Les Premières Sélections',
    desc: 'Après un an de sourcing et de voyages dans les vignobles français et écossais, les 50 premières références sont sélectionnées avec rigueur.',
  },
  {
    year: '2021',
    title: 'Ouverture en Ligne',
    desc: 'Lancement de la plateforme e-commerce avec livraison à Yaoundé. Les premiers clients sont conquis par l\'authenticité et la qualité du service.',
  },
  {
    year: '2022',
    title: 'Extension à Douala',
    desc: '500 commandes en 18 mois. Le service s\'étend à Douala avec un partenaire logistique de confiance. La cave atteint 200 références.',
  },
  {
    year: '2024',
    title: 'Catalogue de 500+ Références',
    desc: 'Partenariats avec des domaines exclusifs, lancement des coffrets cadeaux personnalisés, et intégration du paiement Mobile Money.',
  },
]

const valeurs = [
  {
    title: 'Authenticité',
    icon: '🏅',
    desc: 'Chaque bouteille est sourcée directement auprès des producteurs ou de leurs importateurs agréés.',
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=80&auto=format&fit=crop',
  },
  {
    title: 'Excellence',
    icon: '⭐',
    desc: 'Nous n\'ajoutons à notre catalogue que ce que nous boirions nous-mêmes avec fierté.',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&q=80&auto=format&fit=crop',
  },
  {
    title: 'Service',
    icon: '🤝',
    desc: 'Du conseil personnalisé à la livraison en main propre, votre satisfaction est notre priorité absolue.',
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=600&q=80&auto=format&fit=crop',
  },
  {
    title: 'Accessibilité',
    icon: '🌍',
    desc: 'Des vins du monde entier, accessibles aux Camerounais depuis leur smartphone.',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80&auto=format&fit=crop',
  },
  {
    title: 'Passion',
    icon: '❤️',
    desc: 'Nous sommes avant tout des amoureux du vin et des spiritueux, et ça se ressent.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop',
  },
  {
    title: 'Innovation',
    icon: '🚀',
    desc: 'Paiement Mobile Money, livraison express, recommandations personnalisées — nous innovons pour vous.',
    image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&q=80&auto=format&fit=crop',
  },
]

const equipe = [
  {
    name: 'Bruno N\'Djoug',
    role: 'Fondateur & Directeur',
    bio: 'Sommelier formé à Bordeaux. 10 ans d\'expérience dans la sélection de vins fins.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&q=80&auto=format&fit=crop',
  },
  {
    name: 'Carine Mballa',
    role: 'Responsable Achats',
    bio: 'Voyageuse infatigable. Elle parcourt les vignobles pour dénicher les pépites.',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&q=80&auto=format&fit=crop',
  },
  {
    name: 'Patrick Essebe',
    role: 'Logistique & Livraison',
    bio: 'Garant de la chaîne du froid et de l\'intégrité de chaque bouteille livrée.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&q=80&auto=format&fit=crop',
  },
  {
    name: 'Inès Tankoua',
    role: 'Service Client',
    bio: 'Toujours disponible pour vous conseiller et vous accompagner dans vos choix.',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&q=80&auto=format&fit=crop',
  },
]
</script>

<style scoped>
@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>