<template>
  <!--
    ADRESSE VIEW — Eau de Vie · Cave & Spiritueux
    Vue 3 Composition API + Tailwind
    Gestion des adresses : liste · ajout · édition · suppression · défaut
    Cohérent avec cave-* / gold-*
  -->
  <div class="min-h-screen font-sans bg-cave-900">

    <!-- ══ HERO COMPACT ═══════════════════════════════════════ -->
    <section class="bg-cave-800 border-b border-gold-400/10">
      <div class="absolute inset-0 opacity-[0.025]"
           style="background-image:url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22><path d=%22M40 4 L76 40 L40 76 L4 40 Z%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221%22/></svg>')" />
      <div class="max-w-screen-xl mx-auto px-8 py-12 flex items-center justify-between flex-wrap gap-4">
        <div>
          <p class="text-gold-400 text-[0.62rem] tracking-[0.32em] uppercase mb-2 flex items-center gap-2">
            <span class="w-6 h-px bg-gold-400/60 inline-block" />
            Mon compte
          </p>
          <h1 class="font-serif text-cave-100 text-2xl lg:text-3xl font-semibold"
              style="font-family:'Playfair Display',Georgia,serif">
            Mes adresses de livraison
          </h1>
          <p class="text-cave-400 text-[0.8rem] mt-1">
            {{ addresses.length }} adresse{{ addresses.length !== 1 ? 's' : '' }} enregistrée{{ addresses.length !== 1 ? 's' : '' }}
          </p>
        </div>
        <button
          @click="openForm()"
          class="flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-cave-900
                 font-semibold text-[0.78rem] tracking-[0.12em] uppercase px-6 py-3.5
                 rounded-xl border-none cursor-pointer transition-all duration-200 group">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Ajouter une adresse
        </button>
      </div>
    </section>

    <!-- ══ CORPS ══════════════════════════════════════════════ -->
    <div class="max-w-screen-xl mx-auto px-8 py-12">

      <!-- ── LISTE VIDE ─────────────────────────────────────── -->
      <div v-if="addresses.length === 0 && !showForm"
           class="text-center py-24">
        <div class="w-20 h-20 bg-cave-800 border border-cave-700/50 rounded-2xl
                    flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-cave-600">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <p class="text-cave-300 text-lg font-medium mb-2">Aucune adresse enregistrée</p>
        <p class="text-cave-500 text-[0.82rem] mb-8">
          Ajoutez une adresse pour accélérer vos prochaines commandes.
        </p>
        <button @click="openForm()"
          class="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-cave-900
                 font-semibold text-[0.78rem] tracking-[0.12em] uppercase px-6 py-3.5
                 rounded-xl border-none cursor-pointer transition-all duration-200">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Ajouter ma première adresse
        </button>
      </div>

      <!-- ── GRILLE ADRESSES ────────────────────────────────── -->
      <div v-else-if="!showForm"
           class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

        <!-- Carte adresse -->
        <div
          v-for="addr in addresses" :key="addr.id"
          class="relative bg-cave-800 rounded-2xl border transition-all duration-200"
          :class="addr.isDefault
            ? 'border-gold-400/40 shadow-[0_4px_24px_rgba(201,169,110,0.08)]'
            : 'border-cave-700/50 hover:border-cave-600/70'">

          <!-- Badge défaut -->
          <div v-if="addr.isDefault"
               class="absolute -top-2.5 left-5 bg-gold-400 text-cave-900 text-[0.58rem]
                      font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full">
            ✦ Par défaut
          </div>

          <div class="p-6">
            <!-- En-tête : label + actions -->
            <div class="flex items-start justify-between mb-4">
              <div>
                <p class="text-cave-100 text-[0.9rem] font-semibold">{{ addr.label }}</p>
                <p class="text-cave-500 text-[0.7rem] tracking-wider uppercase mt-0.5">
                  {{ addr.city }}
                </p>
              </div>
              <div class="flex items-center gap-1">
                <!-- Éditer -->
                <button @click="openForm(addr)"
                  class="w-8 h-8 rounded-lg flex items-center justify-center text-cave-500
                         hover:text-gold-400 hover:bg-gold-400/10 transition-all duration-200
                         bg-transparent border-none cursor-pointer"
                  title="Modifier">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
                <!-- Supprimer -->
                <button @click="confirmDelete(addr)"
                  class="w-8 h-8 rounded-lg flex items-center justify-center text-cave-500
                         hover:text-red-400 hover:bg-red-400/10 transition-all duration-200
                         bg-transparent border-none cursor-pointer"
                  title="Supprimer"
                  :disabled="addr.isDefault">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6"/><path d="M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Détails adresse -->
            <div class="space-y-2 mb-5">
              <div class="flex items-start gap-2.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-cave-600 mt-0.5 shrink-0">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <p class="text-cave-300 text-[0.8rem]">{{ addr.firstName }} {{ addr.lastName }}</p>
              </div>
              <div class="flex items-start gap-2.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-cave-600 mt-0.5 shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <p class="text-cave-300 text-[0.8rem] leading-snug">{{ addr.address }}</p>
                  <p class="text-cave-400 text-[0.76rem]">{{ addr.city }}, Cameroun</p>
                  <p v-if="addr.instructions" class="text-cave-600 text-[0.72rem] mt-0.5 italic">
                    {{ addr.instructions }}
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-2.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-cave-600 shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <p class="text-cave-400 text-[0.78rem]">{{ addr.phone }}</p>
              </div>
            </div>

            <!-- Footer carte : définir par défaut -->
            <div class="pt-4 border-t border-cave-700/40">
              <button
                v-if="!addr.isDefault"
                @click="setDefault(addr.id)"
                class="text-cave-500 hover:text-gold-400 text-[0.72rem] tracking-wider
                       uppercase flex items-center gap-1.5 bg-transparent border-none
                       cursor-pointer transition-colors duration-200">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                Définir par défaut
              </button>
              <p v-else class="text-gold-400/60 text-[0.72rem] tracking-wider uppercase flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                Adresse par défaut
              </p>
            </div>
          </div>
        </div>

        <!-- Carte « Ajouter » -->
        <button
          @click="openForm()"
          class="bg-cave-800/40 border-2 border-dashed border-cave-700/50
                 hover:border-gold-400/30 hover:bg-cave-800/70 rounded-2xl
                 flex flex-col items-center justify-center gap-3 py-12 px-6
                 cursor-pointer transition-all duration-200 group min-h-[240px]">
          <div class="w-12 h-12 rounded-xl border border-cave-600/50 group-hover:border-gold-400/40
                      flex items-center justify-center transition-all duration-200">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 class="text-cave-600 group-hover:text-gold-400 transition-colors duration-200">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </div>
          <p class="text-cave-500 group-hover:text-cave-300 text-[0.8rem] transition-colors duration-200">
            Nouvelle adresse
          </p>
        </button>
      </div>

      <!-- ── FORMULAIRE AJOUT / ÉDITION ─────────────────────── -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2">
        <div v-if="showForm"
             class="max-w-2xl mx-auto">

          <!-- En-tête formulaire -->
          <div class="flex items-center justify-between mb-8">
            <div>
              <h2 class="font-serif text-cave-100 text-xl font-semibold"
                  style="font-family:'Playfair Display',Georgia,serif">
                {{ editingId ? 'Modifier l\'adresse' : 'Nouvelle adresse' }}
              </h2>
              <p class="text-cave-500 text-[0.76rem] mt-0.5">
                {{ editingId ? 'Mettez à jour vos informations de livraison.' : 'Renseignez vos informations de livraison.' }}
              </p>
            </div>
            <button @click="cancelForm"
              class="w-9 h-9 rounded-xl border border-cave-600/50 flex items-center justify-center
                     text-cave-500 hover:text-cave-200 hover:border-cave-500
                     bg-transparent cursor-pointer transition-all duration-200">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-8">
            <form @submit.prevent="saveAddress" novalidate class="space-y-5">

              <!-- Label de l'adresse -->
              <div>
                <label class="field-label">
                  Étiquette de l'adresse *
                  <span class="text-cave-600 normal-case tracking-normal ml-1">(ex : Domicile, Bureau)</span>
                </label>
                <div class="flex flex-wrap gap-2 mb-3">
                  <button v-for="preset in labelPresets" :key="preset"
                    type="button"
                    @click="form.label = preset"
                    class="px-3.5 py-1.5 rounded-xl border text-[0.74rem] transition-all duration-200 cursor-pointer"
                    :class="form.label === preset
                      ? 'bg-gold-400/15 border-gold-400/60 text-gold-300 font-semibold'
                      : 'border-cave-600/50 bg-cave-700/30 text-cave-400 hover:border-cave-500'">
                    {{ preset }}
                  </button>
                </div>
                <input v-model="form.label" type="text"
                  placeholder="Ou saisissez un nom personnalisé"
                  class="field-input" :class="errors.label ? '!border-red-500/60' : ''" />
                <p v-if="errors.label" class="field-error">✗ {{ errors.label }}</p>
              </div>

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

              <!-- Téléphone -->
              <div>
                <label class="field-label">Téléphone *</label>
                <div class="relative">
                  <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </span>
                  <input v-model="form.phone" type="tel" autocomplete="tel"
                    placeholder="+237 6XX XXX XXX"
                    class="field-input pl-10" :class="errors.phone ? '!border-red-500/60' : ''" />
                </div>
                <p v-if="errors.phone" class="field-error">✗ {{ errors.phone }}</p>
              </div>

              <!-- Ville -->
              <div>
                <label class="field-label">Ville de livraison *</label>
                <div class="grid grid-cols-2 gap-3">
                  <button v-for="city in ['Yaoundé', 'Douala']" :key="city"
                    type="button"
                    @click="form.city = city"
                    class="py-3.5 rounded-xl border text-[0.82rem] font-medium
                           transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                    :class="form.city === city
                      ? 'bg-gold-400/15 border-gold-400 text-gold-300'
                      : 'bg-cave-700/30 border-cave-600/50 text-cave-400 hover:border-cave-500'">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ city }}
                  </button>
                </div>
                <p v-if="errors.city" class="field-error mt-2">✗ {{ errors.city }}</p>
              </div>

              <!-- Adresse précise -->
              <div>
                <label class="field-label">Quartier / Adresse précise *</label>
                <input v-model="form.address" type="text"
                  placeholder="Ex : Bastos, Rue des Ministères, Imm. Royal, Appt 3B"
                  class="field-input" :class="errors.address ? '!border-red-500/60' : ''" />
                <p v-if="errors.address" class="field-error">✗ {{ errors.address }}</p>
              </div>

              <!-- Instructions -->
              <div>
                <label class="field-label">
                  Instructions <span class="text-cave-600 normal-case tracking-normal">(optionnel)</span>
                </label>
                <textarea v-model="form.instructions" rows="2"
                  placeholder="Code portail, étage, interphone, point de repère…"
                  class="field-input resize-none leading-relaxed" />
              </div>

              <!-- Définir par défaut -->
              <div class="flex items-center gap-3 pt-1">
                <button type="button"
                  @click="form.isDefault = !form.isDefault"
                  class="shrink-0 border flex items-center justify-center
                         transition-all duration-200 bg-transparent cursor-pointer p-0 rounded"
                  :class="form.isDefault
                    ? 'bg-gold-400 border-gold-400'
                    : 'border-cave-500 bg-cave-700/50 hover:border-cave-400'"
                  style="width:18px;height:18px;min-width:18px">
                  <svg v-if="form.isDefault" width="10" height="10" viewBox="0 0 24 24"
                       fill="none" stroke="#1a0f07" stroke-width="3.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </button>
                <span class="text-cave-300 text-[0.82rem] cursor-pointer select-none"
                      @click="form.isDefault = !form.isDefault">
                  Définir comme adresse de livraison par défaut
                </span>
              </div>

              <!-- Erreur globale -->
              <Transition
                enter-active-class="transition-all duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0">
                <div v-if="globalError"
                     class="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-3.5
                            text-red-400 text-[0.78rem] flex items-center gap-2">
                  <span>✗</span> {{ globalError }}
                </div>
              </Transition>

              <!-- Boutons -->
              <div class="flex gap-4 flex-wrap pt-2">
                <button type="button" @click="cancelForm"
                  class="flex-1 sm:flex-none px-6 py-3.5 rounded-xl border border-cave-600/50
                         text-cave-400 hover:text-cave-200 hover:border-cave-500
                         text-[0.78rem] uppercase tracking-wider bg-transparent cursor-pointer
                         transition-all duration-200">
                  Annuler
                </button>
                <button type="submit" :disabled="isSaving"
                  class="flex-1 bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                         text-[0.82rem] tracking-[0.12em] uppercase py-3.5 rounded-xl
                         border-none cursor-pointer transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed
                         flex items-center justify-center gap-2 group">
                  <span v-if="!isSaving" class="flex items-center gap-2">
                    {{ editingId ? 'Enregistrer les modifications' : 'Ajouter cette adresse' }}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                         class="group-hover:translate-x-0.5 transition-transform duration-200">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </span>
                  <span v-else class="flex items-center gap-2">
                    <svg class="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    Enregistrement…
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Transition>

    </div>

    <!-- ══ MODAL CONFIRMATION SUPPRESSION ═══════════════════════ -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0">
      <div v-if="deleteTarget"
           class="fixed inset-0 bg-cave-900/80 z-50 flex items-center justify-center p-6"
           @click.self="deleteTarget = null">
        <div class="bg-cave-800 border border-cave-700/60 rounded-2xl max-w-sm w-full p-8
                    shadow-[0_32px_64px_rgba(0,0,0,0.7)]">
          <!-- Icône -->
          <div class="w-14 h-14 bg-red-500/10 border border-red-500/20 rounded-xl
                      flex items-center justify-center mx-auto mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F87171" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </div>

          <h3 class="font-serif text-cave-100 text-xl font-semibold text-center mb-2"
              style="font-family:'Playfair Display',Georgia,serif">
            Supprimer l'adresse ?
          </h3>
          <p class="text-cave-400 text-[0.82rem] text-center leading-relaxed mb-1">
            « <span class="text-cave-200 font-medium">{{ deleteTarget?.label }}</span> »
          </p>
          <p class="text-cave-500 text-[0.76rem] text-center mb-8">
            Cette action est irréversible.
          </p>

          <div class="flex gap-3">
            <button @click="deleteTarget = null"
              class="flex-1 py-3 rounded-xl border border-cave-600/50 text-cave-400
                     hover:text-cave-200 hover:border-cave-500 text-[0.78rem] uppercase
                     tracking-wider bg-transparent cursor-pointer transition-all duration-200">
              Annuler
            </button>
            <button @click="deleteAddress"
              class="flex-1 py-3 rounded-xl bg-red-500/80 hover:bg-red-500 text-white
                     text-[0.78rem] uppercase tracking-wider font-semibold border-none
                     cursor-pointer transition-all duration-200">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Toast succès -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-3">
      <div v-if="toastMsg"
           class="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
                  bg-cave-700 border border-gold-400/30 rounded-full
                  px-6 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)]
                  text-cave-200 text-[0.78rem] flex items-center gap-2.5 whitespace-nowrap">
        <span class="text-gold-400">✓</span> {{ toastMsg }}
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
// import { useAddressStore } from '@/stores/address'

defineOptions({ name: 'AdresseView' })

// ── Types ────────────────────────────────────────────────────
interface Address {
  id:           number
  label:        string
  firstName:    string
  lastName:     string
  phone:        string
  city:         string
  address:      string
  instructions: string
  isDefault:    boolean
}

// ── État ─────────────────────────────────────────────────────
const showForm    = ref(false)
const editingId   = ref<number | null>(null)
const isSaving    = ref(false)
const globalError = ref('')
const deleteTarget = ref<Address | null>(null)
const toastMsg    = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null
let nextId = 3

// ── Données MOCK ─────────────────────────────────────────────
const addresses = ref<Address[]>([
  {
    id:           1,
    label:        'Domicile',
    firstName:    'Jean',
    lastName:     'Dupont',
    phone:        '+237 677 123 456',
    city:         'Yaoundé',
    address:      'Bastos, Rue des Ministères, Rés. Le Palmier Appt 4A',
    instructions: 'Portail bleu, sonner 2 fois',
    isDefault:    true,
  },
  {
    id:           2,
    label:        'Bureau',
    firstName:    'Jean',
    lastName:     'Dupont',
    phone:        '+237 699 456 789',
    city:         'Yaoundé',
    address:      'Centre-ville, Avenue Kennedy, Tour Hilton 8ème étage',
    instructions: '',
    isDefault:    false,
  },
])

// ── Labels rapides ───────────────────────────────────────────
const labelPresets = ['Domicile', 'Bureau', 'Famille', 'Autre']

// ── Formulaire ───────────────────────────────────────────────
const emptyForm = () => ({
  label: '', firstName: '', lastName: '',
  phone: '', city: 'Yaoundé', address: '',
  instructions: '', isDefault: false,
})

const form   = reactive(emptyForm())
const errors = reactive({
  label: '', firstName: '', lastName: '',
  phone: '', city: '', address: '',
})

// ── Ouvrir formulaire ────────────────────────────────────────
function openForm(addr?: Address) {
  Object.keys(errors).forEach(k => (errors as any)[k] = '')
  globalError.value = ''

  if (addr) {
    // Mode édition
    editingId.value = addr.id
    Object.assign(form, {
      label:        addr.label,
      firstName:    addr.firstName,
      lastName:     addr.lastName,
      phone:        addr.phone,
      city:         addr.city,
      address:      addr.address,
      instructions: addr.instructions,
      isDefault:    addr.isDefault,
    })
  } else {
    // Mode ajout
    editingId.value = null
    Object.assign(form, emptyForm())
    // Si aucune adresse, cocher défaut automatiquement
    if (addresses.value.length === 0) form.isDefault = true
  }
  showForm.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function cancelForm() {
  showForm.value  = false
  editingId.value = null
  globalError.value = ''
}

// ── Validation ───────────────────────────────────────────────
function validate(): boolean {
  Object.keys(errors).forEach(k => (errors as any)[k] = '')
  let ok = true
  if (!form.label.trim())     { errors.label     = 'Requis.'; ok = false }
  if (!form.firstName.trim()) { errors.firstName  = 'Requis.'; ok = false }
  if (!form.lastName.trim())  { errors.lastName   = 'Requis.'; ok = false }
  if (!form.phone.trim())     { errors.phone      = 'Numéro requis.'; ok = false }
  if (!form.city)             { errors.city       = 'Sélectionnez une ville.'; ok = false }
  if (!form.address.trim())   { errors.address    = 'Adresse requise.'; ok = false }
  return ok
}

// ── Sauvegarder ──────────────────────────────────────────────
async function saveAddress() {
  globalError.value = ''
  if (!validate()) return
  isSaving.value = true

  try {
    // 🟡 MOCK
    await new Promise(r => setTimeout(r, 700))

    if (form.isDefault) {
      addresses.value.forEach(a => { a.isDefault = false })
    }

    if (editingId.value !== null) {
      // Mise à jour
      const idx = addresses.value.findIndex(a => a.id === editingId.value)
      if (idx !== -1) {
        addresses.value[idx] = { ...addresses.value[idx], ...form }
      }
      showToast('Adresse mise à jour avec succès')
    } else {
      // Ajout
      addresses.value.push({
        id:           nextId++,
        label:        form.label,
        firstName:    form.firstName,
        lastName:     form.lastName,
        phone:        form.phone,
        city:         form.city,
        address:      form.address,
        instructions: form.instructions,
        isDefault:    form.isDefault,
      })
      showToast('Nouvelle adresse ajoutée')
    }

    showForm.value  = false
    editingId.value = null
  } catch (err) {
    globalError.value = err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.'
  } finally {
    isSaving.value = false
  }
}

// ── Définir par défaut ───────────────────────────────────────
function setDefault(id: number) {
  addresses.value.forEach(a => { a.isDefault = a.id === id })
  showToast('Adresse par défaut mise à jour')
}

// ── Supprimer ────────────────────────────────────────────────
function confirmDelete(addr: Address) {
  if (addr.isDefault) return // Protection : ne pas supprimer l'adresse par défaut
  deleteTarget.value = addr
}

function deleteAddress() {
  if (!deleteTarget.value) return
  const label = deleteTarget.value.label
  addresses.value = addresses.value.filter(a => a.id !== deleteTarget.value!.id)
  deleteTarget.value = null
  showToast(`Adresse « ${label} » supprimée`)
}

// ── Toast ─────────────────────────────────────────────────────
function showToast(msg: string) {
  toastMsg.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastMsg.value = '' }, 2800)
}
</script>

<style scoped>
.field-label { @apply block text-cave-400 text-[0.7rem] tracking-[0.14em] uppercase mb-2 font-medium; }
.field-input  { @apply w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100 text-sm px-4 py-3.5 outline-none placeholder:text-cave-600 focus:border-gold-400 hover:border-cave-500 transition-all duration-200; }
.field-error  { @apply text-red-400 text-xs mt-1.5 flex items-center gap-1; }
</style>