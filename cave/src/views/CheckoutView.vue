<template>
  <!--
    CHECKOUT VIEW — Eau de Vie · Cave & Spiritueux
    Vue 3 Composition API + Tailwind
    Tunnel 3 étapes : Livraison → Paiement → Confirmation
    Récapitulatif sticky, paiements mobiles MTN/Orange/Visa/Cash
    Cohérent avec cave-* / gold-*
  -->
  <div class="min-h-screen font-sans bg-cave-900">

    <!-- ══ HEADER CHECKOUT ════════════════════════════════════ -->
    <header class="bg-cave-800 border-b border-gold-400/10 px-8 py-4">
      <div class="max-w-screen-xl mx-auto flex items-center justify-between">
        <router-link to="/" class="no-underline">
          <p class="font-serif text-gold-400 tracking-[0.2em] text-lg font-bold"
             style="font-family:'Playfair Display',Georgia,serif">EAU DE VIE</p>
        </router-link>

        <!-- Stepper visuel -->
        <div class="flex items-center gap-2">
          <template v-for="(step, i) in steps" :key="step.key">
            <div class="flex items-center gap-2 cursor-pointer"
                 @click="goToStep(i)"
                 :class="i <= currentStep ? 'opacity-100' : 'opacity-30 pointer-events-none'">
              <div class="w-7 h-7 rounded-full flex items-center justify-center text-[0.68rem] font-bold shrink-0 transition-all duration-300"
                   :class="i < currentStep
                     ? 'bg-emerald-500 text-white'
                     : i === currentStep
                       ? 'bg-gold-400 text-cave-900'
                       : 'bg-cave-700 border border-cave-600 text-cave-500'">
                <svg v-if="i < currentStep" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span v-else>{{ i + 1 }}</span>
              </div>
              <span class="hidden sm:block text-[0.72rem] tracking-wider uppercase transition-colors duration-300"
                    :class="i === currentStep ? 'text-gold-400 font-semibold' : i < currentStep ? 'text-emerald-400' : 'text-cave-600'">
                {{ step.label }}
              </span>
            </div>
            <div v-if="i < steps.length - 1"
                 class="w-10 h-px transition-all duration-500"
                 :class="i < currentStep ? 'bg-emerald-500/50' : 'bg-cave-700'" />
          </template>
        </div>

        <div class="hidden md:flex items-center gap-2 text-cave-500 text-[0.68rem]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Paiement sécurisé
        </div>
      </div>
    </header>

    <!-- ══ CORPS ══════════════════════════════════════════════ -->
    <div class="max-w-screen-xl mx-auto px-4 sm:px-8 py-10">
      <div class="grid lg:grid-cols-[1fr_380px] gap-10 items-start">

        <!-- ── COLONNE PRINCIPALE ─────────────────────────── -->
        <div>

          <!-- ════ ÉTAPE 1 — LIVRAISON ════════════════════════ -->
          <Transition name="step" mode="out-in">
            <section v-if="currentStep === 0" key="step-delivery">
              <h2 class="font-serif text-cave-100 text-2xl font-semibold mb-7"
                  style="font-family:'Playfair Display',Georgia,serif">
                Informations de livraison
              </h2>

              <!-- Bannière connexion -->
              <div v-if="!isLoggedIn"
                   class="bg-cave-700/40 border border-gold-400/15 rounded-xl p-5 mb-7 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p class="text-cave-200 text-[0.84rem] font-medium mb-0.5">Déjà client ?</p>
                  <p class="text-cave-500 text-[0.74rem]">Connectez-vous pour pré-remplir vos informations.</p>
                </div>
                <router-link to="/login?redirect=/checkout"
                  class="text-gold-400 hover:text-gold-200 border border-gold-400/40 hover:border-gold-400
                         text-[0.74rem] tracking-[0.1em] uppercase px-4 py-2.5 rounded no-underline
                         transition-all duration-200">
                  Se connecter
                </router-link>
              </div>

              <form @submit.prevent="nextStep" novalidate class="space-y-5">

                <!-- Prénom + Nom -->
                <div class="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label class="field-label">Prénom *</label>
                    <input v-model="delivery.firstName" type="text" autocomplete="given-name"
                      placeholder="Jean"
                      class="field-input"
                      :class="deliveryErrors.firstName ? '!border-red-500/60' : ''" />
                    <p v-if="deliveryErrors.firstName" class="field-error">✗ {{ deliveryErrors.firstName }}</p>
                  </div>
                  <div>
                    <label class="field-label">Nom *</label>
                    <input v-model="delivery.lastName" type="text" autocomplete="family-name"
                      placeholder="Dupont"
                      class="field-input"
                      :class="deliveryErrors.lastName ? '!border-red-500/60' : ''" />
                    <p v-if="deliveryErrors.lastName" class="field-error">✗ {{ deliveryErrors.lastName }}</p>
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
                    <input v-model="delivery.email" type="email" autocomplete="email"
                      placeholder="votre@email.com"
                      class="field-input pl-10"
                      :class="deliveryErrors.email ? '!border-red-500/60' : ''" />
                  </div>
                  <p v-if="deliveryErrors.email" class="field-error">✗ {{ deliveryErrors.email }}</p>
                </div>

                <!-- Téléphone -->
                <div>
                  <label class="field-label">Téléphone *</label>
                  <div class="relative">
                    <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 19.79 19.79 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    </span>
                    <input v-model="delivery.phone" type="tel" autocomplete="tel"
                      placeholder="+237 6XX XXX XXX"
                      class="field-input pl-10"
                      :class="deliveryErrors.phone ? '!border-red-500/60' : ''" />
                  </div>
                  <p v-if="deliveryErrors.phone" class="field-error">✗ {{ deliveryErrors.phone }}</p>
                </div>

                <!-- Ville -->
                <div>
                  <label class="field-label">Ville de livraison *</label>
                  <div class="grid sm:grid-cols-2 gap-3">
                    <button v-for="city in ['Yaoundé', 'Douala']" :key="city"
                      type="button"
                      @click="delivery.city = city"
                      class="py-3.5 rounded-xl border text-[0.82rem] font-medium
                             transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                      :class="delivery.city === city
                        ? 'bg-gold-400/15 border-gold-400 text-gold-300'
                        : 'bg-cave-700/30 border-cave-600/50 text-cave-400 hover:border-cave-500'">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      {{ city }}
                    </button>
                  </div>
                  <p v-if="deliveryErrors.city" class="field-error mt-2">✗ {{ deliveryErrors.city }}</p>
                </div>

                <!-- Adresse -->
                <div>
                  <label class="field-label">Quartier / Adresse précise *</label>
                  <input v-model="delivery.address" type="text"
                    placeholder="Ex : Bastos, Rue des Ministères, Imm. Royal"
                    class="field-input"
                    :class="deliveryErrors.address ? '!border-red-500/60' : ''" />
                  <p v-if="deliveryErrors.address" class="field-error">✗ {{ deliveryErrors.address }}</p>
                </div>

                <!-- Instructions -->
                <div>
                  <label class="field-label">
                    Instructions <span class="text-cave-600 normal-case tracking-normal">(optionnel)</span>
                  </label>
                  <textarea v-model="delivery.instructions" rows="2"
                    placeholder="Interphone, étage, code d'accès…"
                    class="field-input resize-none leading-relaxed" />
                </div>

                <!-- Mode de livraison -->
                <div>
                  <label class="field-label">Mode de livraison</label>
                  <div class="space-y-3">
                    <label v-for="mode in deliveryModes" :key="mode.key"
                      class="flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200"
                      :class="delivery.mode === mode.key
                        ? 'border-gold-400 bg-gold-400/8'
                        : 'border-cave-600/50 bg-cave-700/20 hover:border-cave-500'">
                      <div class="mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200"
                           :class="delivery.mode === mode.key ? 'border-gold-400' : 'border-cave-500'">
                        <div v-if="delivery.mode === mode.key" class="w-2 h-2 rounded-full bg-gold-400" />
                      </div>
                      <input type="radio" v-model="delivery.mode" :value="mode.key" class="sr-only" />
                      <div class="flex-1">
                        <div class="flex items-center justify-between flex-wrap gap-1">
                          <p class="text-cave-100 text-[0.84rem] font-semibold">{{ mode.label }}</p>
                          <p class="font-serif text-gold-400 text-[0.88rem] font-bold"
                             style="font-family:'Playfair Display',Georgia,serif">
                            {{ mode.price === 0 ? 'Gratuite' : formatPrice(mode.price) }}
                          </p>
                        </div>
                        <p class="text-cave-500 text-[0.74rem] mt-0.5">{{ mode.desc }}</p>
                      </div>
                    </label>
                  </div>
                </div>

                <button type="submit"
                  class="w-full bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                         text-[0.82rem] tracking-[0.12em] uppercase py-4 rounded-xl
                         border-none cursor-pointer transition-all duration-200
                         flex items-center justify-center gap-2 group mt-2">
                  Continuer vers le paiement
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                       class="group-hover:translate-x-0.5 transition-transform duration-200">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
              </form>
            </section>
          </Transition>

          <!-- ════ ÉTAPE 2 — PAIEMENT ══════════════════════════ -->
          <Transition name="step" mode="out-in">
            <section v-if="currentStep === 1" key="step-payment">
              <h2 class="font-serif text-cave-100 text-2xl font-semibold mb-7"
                  style="font-family:'Playfair Display',Georgia,serif">
                Mode de paiement
              </h2>

              <!-- Récap adresse -->
              <div class="bg-cave-700/30 border border-cave-600/40 rounded-xl p-4 mb-7 flex items-start justify-between gap-4">
                <div>
                  <p class="text-cave-400 text-[0.65rem] tracking-[0.14em] uppercase mb-1">Livraison à</p>
                  <p class="text-cave-100 text-[0.84rem] font-medium">{{ delivery.firstName }} {{ delivery.lastName }}</p>
                  <p class="text-cave-400 text-[0.76rem]">{{ delivery.address }}, {{ delivery.city }}</p>
                  <p class="text-cave-400 text-[0.76rem]">{{ delivery.phone }}</p>
                </div>
                <button @click="currentStep = 0"
                  class="text-gold-400 hover:text-gold-200 text-[0.72rem]
                         bg-transparent border-none cursor-pointer transition-colors duration-200 uppercase tracking-wider shrink-0">
                  Modifier
                </button>
              </div>

              <!-- Méthodes -->
              <div class="space-y-4 mb-7">
                <div v-for="method in paymentMethods" :key="method.key"
                  @click="payment.method = method.key"
                  class="rounded-xl border cursor-pointer transition-all duration-200 overflow-hidden"
                  :class="payment.method === method.key
                    ? 'border-gold-400 bg-gold-400/6'
                    : 'border-cave-600/50 bg-cave-700/20 hover:border-cave-500'">

                  <div class="flex items-center gap-4 p-5">
                    <div class="mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200"
                         :class="payment.method === method.key ? 'border-gold-400' : 'border-cave-500'">
                      <div v-if="payment.method === method.key" class="w-2 h-2 rounded-full bg-gold-400" />
                    </div>
                    <div class="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0"
                         :class="method.bgClass">
                      {{ method.icon }}
                    </div>
                    <div class="flex-1">
                      <p class="text-cave-100 text-[0.86rem] font-semibold">{{ method.label }}</p>
                      <p class="text-cave-500 text-[0.72rem]">{{ method.desc }}</p>
                    </div>
                    <span v-if="method.badge"
                          class="bg-emerald-500/15 border border-emerald-500/30 rounded
                                 text-emerald-400 text-[0.6rem] font-bold tracking-wider uppercase px-2 py-0.5">
                      {{ method.badge }}
                    </span>
                  </div>

                  <!-- Input mobile money -->
                  <Transition
                    enter-active-class="transition-all duration-200 ease-out"
                    enter-from-class="opacity-0"
                    enter-to-class="opacity-100"
                    leave-active-class="transition-all duration-150"
                    leave-from-class="opacity-100"
                    leave-to-class="opacity-0">
                    <div v-if="payment.method === method.key && method.hasMobileInput"
                         class="px-5 pb-5 border-t border-cave-700/60">
                      <label class="field-label mt-4 mb-2">Numéro {{ method.label }}</label>
                      <div class="relative">
                        <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-cave-500 pointer-events-none">📱</span>
                        <input v-model="payment.mobileNumber" type="tel"
                          :placeholder="method.placeholder"
                          class="field-input pl-10"
                          :class="paymentErrors.mobileNumber ? '!border-red-500/60' : ''" />
                      </div>
                      <p v-if="paymentErrors.mobileNumber" class="field-error">✗ {{ paymentErrors.mobileNumber }}</p>
                      <p class="text-cave-600 text-[0.68rem] mt-2 leading-snug">
                        Vous recevrez une notification pour valider le paiement.
                      </p>
                    </div>
                  </Transition>

                  <!-- Input carte bancaire -->
                  <Transition
                    enter-active-class="transition-all duration-200 ease-out"
                    enter-from-class="opacity-0"
                    enter-to-class="opacity-100"
                    leave-active-class="transition-all duration-150"
                    leave-from-class="opacity-100"
                    leave-to-class="opacity-0">
                    <div v-if="payment.method === method.key && method.hasCardInput"
                         class="px-5 pb-5 border-t border-cave-700/60">
                      <div class="mt-4 space-y-4">
                        <div>
                          <label class="field-label">Numéro de carte</label>
                          <input v-model="payment.cardNumber" type="text"
                            placeholder="0000 0000 0000 0000" maxlength="19"
                            @input="formatCard"
                            class="field-input font-mono tracking-widest"
                            :class="paymentErrors.cardNumber ? '!border-red-500/60' : ''" />
                          <p v-if="paymentErrors.cardNumber" class="field-error">✗ {{ paymentErrors.cardNumber }}</p>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                          <div>
                            <label class="field-label">Expiration</label>
                            <input v-model="payment.cardExpiry" type="text" placeholder="MM/AA" maxlength="5"
                              class="field-input"
                              :class="paymentErrors.cardExpiry ? '!border-red-500/60' : ''" />
                            <p v-if="paymentErrors.cardExpiry" class="field-error">✗ {{ paymentErrors.cardExpiry }}</p>
                          </div>
                          <div>
                            <label class="field-label">CVV</label>
                            <input v-model="payment.cardCvv" type="password" placeholder="•••" maxlength="4"
                              class="field-input"
                              :class="paymentErrors.cardCvv ? '!border-red-500/60' : ''" />
                            <p v-if="paymentErrors.cardCvv" class="field-error">✗ {{ paymentErrors.cardCvv }}</p>
                          </div>
                        </div>
                        <div>
                          <label class="field-label">Nom sur la carte</label>
                          <input v-model="payment.cardName" type="text" placeholder="JEAN DUPONT"
                            class="field-input uppercase tracking-widest"
                            :class="paymentErrors.cardName ? '!border-red-500/60' : ''" />
                          <p v-if="paymentErrors.cardName" class="field-error">✗ {{ paymentErrors.cardName }}</p>
                        </div>
                      </div>
                    </div>
                  </Transition>
                </div>
              </div>

              <!-- Trust badges ← ICI, là où tu t'étais arrêté -->
              <div class="flex flex-wrap gap-x-6 gap-y-3 mb-8">
                <div v-for="badge in trustBadges" :key="badge.text"
                     class="flex items-center gap-2 text-cave-500 text-[0.72rem]">
                  <span class="text-gold-400/70 shrink-0">{{ badge.icon }}</span>
                  {{ badge.text }}
                </div>
              </div>

              <!-- Erreur globale paiement -->
              <Transition
                enter-active-class="transition-all duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0">
                <div v-if="globalPaymentError"
                     class="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-4
                            text-red-400 text-[0.8rem] flex items-center gap-2 mb-5">
                  <span class="shrink-0">✗</span> {{ globalPaymentError }}
                </div>
              </Transition>

              <!-- CTAs -->
              <div class="flex gap-4 flex-wrap items-center">
                <button @click="currentStep = 0"
                  class="flex items-center gap-2 text-cave-400 hover:text-cave-200 text-[0.78rem]
                         uppercase tracking-wider bg-transparent border-none cursor-pointer
                         transition-colors duration-200">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
                  </svg>
                  Retour
                </button>
                <button @click="placeOrder" :disabled="isOrdering"
                  class="flex-1 bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                         text-[0.84rem] tracking-[0.12em] uppercase py-4 rounded-xl
                         border-none cursor-pointer transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed
                         flex items-center justify-center gap-2 group">
                  <span v-if="!isOrdering" class="flex items-center gap-2">
                    Confirmer — {{ formatPrice(orderTotal) }}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                         class="group-hover:translate-x-0.5 transition-transform duration-200">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </span>
                  <span v-else class="flex items-center gap-2">
                    <svg class="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    Traitement…
                  </span>
                </button>
              </div>
            </section>
          </Transition>

          <!-- ════ ÉTAPE 3 — CONFIRMATION ══════════════════════ -->
          <Transition name="step" mode="out-in">
            <section v-if="currentStep === 2" key="step-confirm" class="text-center py-8">
              <div class="w-20 h-20 bg-emerald-500/15 border border-emerald-500/30 rounded-full
                          flex items-center justify-center mx-auto mb-7">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <p class="text-gold-400 text-[0.65rem] tracking-[0.28em] uppercase mb-2">Commande confirmée</p>
              <h2 class="font-serif text-cave-100 text-3xl font-semibold mb-3"
                  style="font-family:'Playfair Display',Georgia,serif">
                Merci, {{ delivery.firstName }} !
              </h2>
              <p class="text-cave-400 text-[0.88rem] max-w-md mx-auto leading-relaxed mb-2">
                Votre commande <strong class="text-gold-400">#{{ orderNumber }}</strong> a bien été reçue.
                Un SMS de confirmation sera envoyé au
                <span class="text-cave-200">{{ delivery.phone }}</span>.
              </p>
              <p class="text-cave-500 text-[0.78rem] mb-10">
                Livraison estimée :
                <span class="text-cave-300 font-medium">{{ estimatedDelivery }}</span>
              </p>

              <!-- Récap produits -->
              <div class="bg-cave-800 border border-cave-700/50 rounded-2xl p-6 max-w-md mx-auto mb-8 text-left">
                <p class="text-cave-400 text-[0.68rem] tracking-[0.18em] uppercase mb-4">Votre commande</p>
                <div v-for="item in cartItems" :key="item.id"
                     class="flex items-center justify-between py-2.5 border-b border-cave-700/40 last:border-0">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-cave-700">
                      <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p class="text-cave-100 text-[0.8rem] font-medium">{{ item.name }}</p>
                      <p class="text-cave-500 text-[0.68rem]">× {{ item.qty }}</p>
                    </div>
                  </div>
                  <p class="text-cave-300 text-[0.8rem] font-semibold">{{ formatPrice(item.price * item.qty) }}</p>
                </div>
                <div class="mt-4 pt-4 border-t border-cave-700/60 flex items-center justify-between">
                  <p class="text-cave-300 font-semibold text-[0.88rem]">Total payé</p>
                  <p class="font-serif text-gold-400 text-xl font-bold"
                     style="font-family:'Playfair Display',Georgia,serif">
                    {{ formatPrice(orderTotal) }}
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap gap-4 justify-center">
                <router-link to="/account/orders"
                  class="bg-cave-700 hover:bg-cave-600 border border-cave-600/50 text-cave-200
                         text-[0.78rem] tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl no-underline
                         transition-all duration-200">
                  Suivre ma commande
                </router-link>
                <router-link to="/catalogue"
                  class="bg-gold-400 hover:bg-gold-500 text-cave-900 font-semibold
                         text-[0.78rem] tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl no-underline
                         transition-all duration-200">
                  Continuer mes achats
                </router-link>
              </div>
            </section>
          </Transition>

        </div>

        <!-- ── RÉCAPITULATIF STICKY ────────────────────────── -->
        <aside v-if="currentStep < 2" class="lg:sticky lg:top-24 space-y-5">

          <!-- Panier -->
          <div class="bg-cave-800 rounded-2xl border border-gold-400/10 p-6">
            <h3 class="font-serif text-cave-200 text-lg font-semibold mb-5 flex items-center justify-between"
                style="font-family:'Playfair Display',Georgia,serif">
              Votre commande
              <span class="text-cave-500 text-[0.68rem] font-normal tracking-wider uppercase">
                {{ cartItems.length }} article{{ cartItems.length > 1 ? 's' : '' }}
              </span>
            </h3>

            <div class="space-y-4 mb-5">
              <div v-for="item in cartItems" :key="item.id" class="flex items-center gap-3.5">
                <div class="relative shrink-0">
                  <div class="w-14 h-14 rounded-xl overflow-hidden bg-cave-700">
                    <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
                  </div>
                  <span class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-cave-600 border border-cave-700
                               rounded-full text-[0.58rem] text-cave-200 font-bold
                               flex items-center justify-center">
                    {{ item.qty }}
                  </span>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-cave-200 text-[0.82rem] font-medium truncate">{{ item.name }}</p>
                  <p class="text-cave-500 text-[0.7rem] truncate">{{ item.variant }}</p>
                </div>
                <p class="text-cave-300 text-[0.82rem] font-semibold shrink-0">
                  {{ formatPrice(item.price * item.qty) }}
                </p>
              </div>
            </div>

            <!-- Code promo -->
            <div class="border-t border-cave-700/60 pt-4 mb-4">
              <div v-if="!promoApplied" class="flex gap-2">
                <input v-model="promoCode" type="text" placeholder="Code promo"
                  @keyup.enter="applyPromo"
                  class="flex-1 bg-cave-700/50 border border-cave-600/60 rounded text-cave-100
                         text-[0.78rem] px-3 py-2.5 outline-none placeholder:text-cave-600
                         focus:border-gold-400 transition-all duration-200" />
                <button @click="applyPromo"
                  class="bg-cave-700 hover:bg-cave-600 border border-cave-600/50 text-cave-300
                         text-[0.72rem] uppercase tracking-wider px-4 py-2.5 rounded
                         transition-all duration-200 cursor-pointer whitespace-nowrap">
                  OK
                </button>
              </div>
              <div v-else class="flex items-center justify-between text-emerald-400 text-[0.78rem]">
                <span class="flex items-center gap-1.5">✓ {{ promoCode.toUpperCase() }} — −10%</span>
                <button @click="promoApplied = false; promoCode = ''"
                  class="text-cave-500 hover:text-cave-300 bg-transparent border-none cursor-pointer text-xs">
                  ✕
                </button>
              </div>
              <p v-if="promoError" class="text-red-400 text-[0.68rem] mt-1.5">{{ promoError }}</p>
            </div>

            <!-- Lignes totaux -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between text-[0.8rem]">
                <span class="text-cave-400">Sous-total</span>
                <span class="text-cave-300">{{ formatPrice(subtotal) }}</span>
              </div>
              <div v-if="promoApplied" class="flex items-center justify-between text-[0.8rem]">
                <span class="text-emerald-400">Remise (10%)</span>
                <span class="text-emerald-400">− {{ formatPrice(discount) }}</span>
              </div>
              <div class="flex items-center justify-between text-[0.8rem]">
                <span class="text-cave-400">Livraison</span>
                <span :class="deliveryCost === 0 ? 'text-emerald-400' : 'text-cave-300'">
                  {{ deliveryCost === 0 ? 'Gratuite' : formatPrice(deliveryCost) }}
                </span>
              </div>
              <div class="flex items-center justify-between pt-3 border-t border-cave-700/60">
                <span class="text-cave-200 font-semibold text-[0.88rem]">Total</span>
                <span class="font-serif text-gold-400 text-xl font-bold"
                      style="font-family:'Playfair Display',Georgia,serif">
                  {{ formatPrice(orderTotal) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Info livraison choisie -->
          <div v-if="delivery.city"
               class="bg-cave-800/60 border border-cave-700/40 rounded-xl px-5 py-4 flex items-center gap-3">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-gold-400 shrink-0">
              <rect x="1" y="3" width="15" height="13" rx="1"/>
              <path d="M16 8h4l3 4v3h-7V8z"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <p class="text-cave-400 text-[0.76rem] leading-snug">
              <strong class="text-cave-200">{{ delivery.city }}</strong> —
              {{ selectedDeliveryMode?.label }}
              <span v-if="selectedDeliveryMode?.price === 0" class="text-emerald-400"> · Gratuite</span>
            </p>
          </div>

          <!-- Trust mini-badges en grille -->
          <div class="grid grid-cols-2 gap-2">
            <div v-for="b in trustBadges.slice(0, 4)" :key="b.text"
                 class="bg-cave-800/50 border border-cave-700/30 rounded-lg p-3 flex items-center gap-2">
              <span class="text-gold-400/70 text-sm shrink-0">{{ b.icon }}</span>
              <span class="text-cave-500 text-[0.65rem] leading-snug">{{ b.text }}</span>
            </div>
          </div>

        </aside>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
// import { useCartStore } from '@/stores/cart'
// import { useRouter } from 'vue-router'

defineOptions({ name: 'CheckoutView' })

// ── État global ──────────────────────────────────────────────
const currentStep        = ref(0)
const isOrdering         = ref(false)
const isLoggedIn         = ref(false)
const globalPaymentError = ref('')
const orderNumber        = ref('')
const promoCode          = ref('')
const promoApplied       = ref(false)
const promoError         = ref('')

// ── Étapes ───────────────────────────────────────────────────
const steps = [
  { key: 'delivery', label: 'Livraison'     },
  { key: 'payment',  label: 'Paiement'      },
  { key: 'confirm',  label: 'Confirmation'  },
]

// ── Formulaire livraison ─────────────────────────────────────
const delivery = reactive({
  firstName:    '',
  lastName:     '',
  email:        '',
  phone:        '',
  city:         'Yaoundé',
  address:      '',
  instructions: '',
  mode:         'standard',
})

const deliveryErrors = reactive({
  firstName: '', lastName: '', email: '',
  phone: '', city: '', address: '',
})

// ── Formulaire paiement ──────────────────────────────────────
const payment = reactive({
  method:       'mtn',
  mobileNumber: '',
  cardNumber:   '',
  cardExpiry:   '',
  cardCvv:      '',
  cardName:     '',
})

const paymentErrors = reactive({
  mobileNumber: '', cardNumber: '',
  cardExpiry: '', cardCvv: '', cardName: '',
})

// ── Modes de livraison ───────────────────────────────────────
const deliveryModes = [
  { key: 'standard',  label: 'Livraison standard',  desc: 'Sous 24–48h à Yaoundé et Douala',         price: 0    },
  { key: 'express',   label: 'Livraison express',    desc: 'Livraison le jour même (commande avant 17h)', price: 3500 },
  { key: 'scheduled', label: 'Livraison planifiée',  desc: 'Choisissez votre créneau horaire',        price: 2000 },
]

const selectedDeliveryMode = computed(() =>
  deliveryModes.find(m => m.key === delivery.mode)
)

// ── Méthodes de paiement ─────────────────────────────────────
const paymentMethods = [
  {
    key: 'mtn',    label: 'MTN Mobile Money',   icon: '📱', bgClass: 'bg-yellow-400/15',
    desc: 'Paiement instantané via MTN MoMo',   badge: 'Recommandé',
    hasMobileInput: true,  hasCardInput: false,
    placeholder: '+237 67X XXX XXX',
  },
  {
    key: 'orange', label: 'Orange Money',        icon: '🟠', bgClass: 'bg-orange-400/15',
    desc: 'Paiement mobile Orange Cameroun',     badge: null,
    hasMobileInput: true,  hasCardInput: false,
    placeholder: '+237 69X XXX XXX',
  },
  {
    key: 'card',   label: 'Carte bancaire',      icon: '💳', bgClass: 'bg-blue-400/15',
    desc: 'Visa, Mastercard — 3D Secure',        badge: null,
    hasMobileInput: false, hasCardInput: true,
    placeholder: '',
  },
  {
    key: 'cash',   label: 'Paiement à la livraison', icon: '💵', bgClass: 'bg-emerald-400/15',
    desc: 'Espèces à la réception',              badge: null,
    hasMobileInput: false, hasCardInput: false,
    placeholder: '',
  },
]

// ── Trust badges ─────────────────────────────────────────────
const trustBadges = [
  { icon: '🔒', text: 'Paiement 100% sécurisé'  },
  { icon: '✓',  text: 'Données cryptées SSL'     },
  { icon: '↩',  text: 'Retour sous 7 jours'      },
  { icon: '🚚', text: 'Livraison suivie'          },
  { icon: '📞', text: 'Support 7j/7'             },
  { icon: '⭐', text: 'Satisfaction garantie'    },
]

// ── Panier MOCK ──────────────────────────────────────────────
const cartItems = ref([
  {
    id: 1, name: 'Château Margaux 2018', variant: '75cl · Bordeaux Rouge',
    price: 85000, qty: 1,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=200&q=80&auto=format&fit=crop',
  },
  {
    id: 2, name: 'Hennessy XO', variant: '70cl · Cognac',
    price: 48000, qty: 1,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=200&q=80&auto=format&fit=crop',
  },
  {
    id: 3, name: 'Dom Pérignon Brut', variant: '75cl · Champagne',
    price: 95000, qty: 1,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80&auto=format&fit=crop',
  },
])

// ── Calculs ──────────────────────────────────────────────────
const subtotal     = computed(() => cartItems.value.reduce((s, i) => s + i.price * i.qty, 0))
const discount     = computed(() => promoApplied.value ? Math.round(subtotal.value * 0.1) : 0)
const deliveryCost = computed(() => selectedDeliveryMode.value?.price ?? 0)
const orderTotal   = computed(() => subtotal.value - discount.value + deliveryCost.value)

const estimatedDelivery = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + (delivery.mode === 'express' ? 0 : 1))
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
})

// ── Utils ────────────────────────────────────────────────────
function formatPrice(p: number): string {
  return new Intl.NumberFormat('fr-FR').format(p) + ' FCFA'
}

function formatCard() {
  payment.cardNumber = payment.cardNumber
    .replace(/\D/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim()
    .slice(0, 19)
}

// ── Navigation ───────────────────────────────────────────────
function goToStep(i: number) {
  if (i <= currentStep.value) currentStep.value = i
}

// ── Validation étape 1 ───────────────────────────────────────
function validateDelivery(): boolean {
  Object.keys(deliveryErrors).forEach(k => (deliveryErrors as any)[k] = '')
  let ok = true
  if (!delivery.firstName.trim())  { deliveryErrors.firstName = 'Requis.'; ok = false }
  if (!delivery.lastName.trim())   { deliveryErrors.lastName  = 'Requis.'; ok = false }
  if (!delivery.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(delivery.email)) {
    deliveryErrors.email = 'E-mail invalide.'; ok = false
  }
  if (!delivery.phone.trim())  { deliveryErrors.phone   = 'Numéro requis.'; ok = false }
  if (!delivery.city)          { deliveryErrors.city    = 'Sélectionnez une ville.'; ok = false }
  if (!delivery.address.trim()) { deliveryErrors.address = 'Adresse requise.'; ok = false }
  return ok
}

function nextStep() {
  if (currentStep.value === 0 && validateDelivery()) currentStep.value = 1
}

// ── Validation paiement ──────────────────────────────────────
function validatePayment(): boolean {
  Object.keys(paymentErrors).forEach(k => (paymentErrors as any)[k] = '')
  let ok = true
  const m = paymentMethods.find(p => p.key === payment.method)

  if (m?.hasMobileInput && !payment.mobileNumber.trim()) {
    paymentErrors.mobileNumber = 'Numéro requis pour ce mode de paiement.'
    ok = false
  }
  if (m?.hasCardInput) {
    if (!payment.cardNumber || payment.cardNumber.replace(/\s/g, '').length < 16) {
      paymentErrors.cardNumber = 'Numéro de carte invalide.'; ok = false
    }
    if (!payment.cardExpiry || !/^\d{2}\/\d{2}$/.test(payment.cardExpiry)) {
      paymentErrors.cardExpiry = 'Format MM/AA requis.'; ok = false
    }
    if (!payment.cardCvv || payment.cardCvv.length < 3) {
      paymentErrors.cardCvv = 'CVV invalide.'; ok = false
    }
    if (!payment.cardName.trim()) {
      paymentErrors.cardName = 'Nom requis.'; ok = false
    }
  }
  return ok
}

// ── Passer commande ──────────────────────────────────────────
async function placeOrder() {
  globalPaymentError.value = ''
  if (!validatePayment()) return

  isOrdering.value = true
  try {
    // 🟡 MOCK — simulé localement
    await new Promise(r => setTimeout(r, 1600))

    // 🔌 VRAI APPEL — décommenter quand backend prêt
    // await orderService.create({ delivery, payment, items: cartItems.value })

    orderNumber.value = 'EDV-' + Date.now().toString(36).toUpperCase().slice(-8)
    currentStep.value = 2

    // cartStore.clear()
  } catch (err) {
    globalPaymentError.value = err instanceof Error
      ? err.message
      : 'Le paiement a échoué. Veuillez réessayer ou choisir un autre mode.'
  } finally {
    isOrdering.value = false
  }
}

// ── Promo ────────────────────────────────────────────────────
function applyPromo() {
  promoError.value = ''
  if (!promoCode.value.trim()) { promoError.value = 'Entrez un code promo.'; return }
  const valid = ['CAVE10', 'BIENVENUE', 'VIP2025']
  if (valid.includes(promoCode.value.toUpperCase())) {
    promoApplied.value = true
  } else {
    promoError.value = 'Code invalide ou expiré.'
  }
}
</script>

<style scoped>
.field-label {
  @apply block text-cave-400 text-[0.7rem] tracking-[0.14em] uppercase mb-2 font-medium;
}
.field-input {
  @apply w-full bg-cave-700/50 border border-cave-600/60 rounded text-cave-100 text-sm
         px-4 py-3.5 outline-none placeholder:text-cave-600
         focus:border-gold-400 hover:border-cave-500 transition-all duration-200;
}
.field-error {
  @apply text-red-400 text-xs mt-1.5 flex items-center gap-1;
}

/* Transitions entre étapes */
.step-enter-active,
.step-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.step-enter-from { opacity: 0; transform: translateX(16px);  }
.step-leave-to   { opacity: 0; transform: translateX(-16px); }
</style>