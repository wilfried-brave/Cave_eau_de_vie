<template>
  <div class="bg-cave-50 font-sans min-h-screen flex items-center justify-center
              overflow-hidden relative px-6">

    <!-- Fond décoratif -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <!-- Grands chiffres 404 en fond -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                  font-serif text-cave-100 font-bold select-none leading-none
                  whitespace-nowrap"
           style="font-size: clamp(120px, 25vw, 320px); opacity: 0.35">
        404
      </div>
      <!-- Cercles décoratifs -->
      <div class="absolute -top-20 -right-20 w-80 h-80 rounded-full
                  border border-gold-400/10" />
      <div class="absolute -bottom-32 -left-20 w-96 h-96 rounded-full
                  border border-gold-400/8" />
    </div>

    <!-- Contenu -->
    <div class="relative z-10 text-center max-w-lg">

      <!-- Icône bouteille cassée -->
      <div class="w-24 h-24 rounded-full bg-cave-800/8 flex items-center justify-center
                  mx-auto mb-8 text-5xl animate-[wiggle_2s_ease-in-out_infinite]">
        🍷
      </div>

      <!-- Badge -->
      <div class="inline-flex items-center gap-2 border border-gold-400/30
                  bg-gold-400/6 rounded-full px-4 py-1.5 mb-6">
        <span class="w-1.5 h-1.5 rounded-full bg-gold-400" />
        <span class="text-gold-700 text-xs tracking-[0.2em] uppercase font-medium">
          Erreur 404
        </span>
      </div>

      <h1 class="font-serif text-cave-800 text-4xl lg:text-5xl font-bold
                 leading-tight mb-4">
        Cette bouteille<br>
        <span class="text-gold-500 italic">n'existe plus</span>
      </h1>

      <p class="text-cave-500 text-base leading-relaxed mb-10 max-w-md mx-auto">
        La page que vous recherchez a été déplacée, supprimée ou n'a jamais existé.
        Mais notre cave regorge de merveilles qui vous attendent.
      </p>

      <!-- Actions -->
      <div class="flex flex-wrap gap-4 justify-center mb-12">
        <router-link
          to="/"
          class="group inline-flex items-center gap-2 bg-cave-800 hover:bg-gold-400
                 text-white hover:text-cave-800 font-semibold text-sm tracking-widest
                 uppercase px-8 py-4 rounded-lg no-underline transition-all duration-300"
        >
          <svg class="w-4 h-4 transition-transform group-hover:-translate-x-1"
               viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Retour à l'accueil
        </router-link>
        <router-link
          to="/catalogue"
          class="inline-flex items-center gap-2 border border-cave-200 text-cave-600
                 hover:border-gold-400 hover:text-gold-600 font-medium text-sm
                 tracking-widest uppercase px-8 py-4 rounded-lg no-underline
                 transition-all duration-200"
        >
          Explorer la cave
        </router-link>
      </div>

      <!-- Suggestions rapides -->
      <div class="border-t border-cave-100 pt-8">
        <p class="text-cave-400 text-xs tracking-[0.2em] uppercase mb-4">
          Peut-être cherchiez-vous…
        </p>
        <div class="flex flex-wrap gap-2 justify-center">
          <router-link
            v-for="link in quickLinks"
            :key="link.to"
            :to="link.to"
            class="inline-flex items-center gap-1.5 border border-cave-200 text-cave-600
                   hover:border-gold-400/60 hover:text-gold-600 hover:bg-gold-400/5
                   text-xs tracking-widest uppercase px-4 py-2 rounded-full no-underline
                   transition-all duration-200"
          >
            {{ link.icon }} {{ link.label }}
          </router-link>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'NotFoundView' })

const quickLinks = [
  { to: '/catalogue?type=rouge',     icon: '🍷', label: 'Vins Rouges'   },
  { to: '/catalogue?type=whisky',    icon: '🥃', label: 'Whiskies'      },
  { to: '/catalogue?type=champagne', icon: '🥂', label: 'Champagnes'    },
  { to: '/coffrets',                 icon: '🎁', label: 'Coffrets'      },
  { to: '/blog',                     icon: '📰', label: 'Blog'          },
  { to: '/contact',                  icon: '✉️', label: 'Contact'       },
]
</script>

<style scoped>
@keyframes wiggle {
  0%, 100% { transform: rotate(-3deg); }
  50%       { transform: rotate(3deg);  }
}
</style>