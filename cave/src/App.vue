<template>
  <!--
    ✅ bg-cave-50    → fond crème (défini dans tailwind.config.js)
    ✅ font-sans     → DM Sans (défini dans tailwind.config.js)
    ✅ text-cave-600 → texte principal foncé
    ❌ SUPPRIMÉ : bg-cave-green-900 (couleur inexistante)
    ❌ SUPPRIMÉ : <style> avec CSS — remplacé par classes Tailwind sur <transition>
  -->
  <div class="min-h-screen w-full bg-cave-50 font-sans text-cave-600">

    <AppNavbar />

    <main class="min-h-[calc(100vh-64px)]">
      <router-view v-slot="{ Component }">
        <!--
          Transition page-à-page 100% Tailwind
          enter-active-class / leave-active-class remplacent .fade-enter-active
          enter-from-class  / leave-to-class       remplacent .fade-enter-from
        -->
        <transition
          enter-active-class="transition-opacity duration-200 ease-in"
          leave-active-class="transition-opacity duration-150 ease-out"
          enter-from-class="opacity-0"
          leave-to-class="opacity-0"
          mode="out-in"
        >
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <AppFooter />

  </div>
</template>

<script setup lang="ts">
// ✅ Imports corrects → components/layout/  (PAS views/)
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>
<!--
  ✅ ZÉRO <style> ici
  Toutes les transitions sont gérées par les classes Tailwind ci-dessus
-->