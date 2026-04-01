// ═══════════════════════════════════════════════════════════
//  stores/cart.js — Store Pinia panier
//  Stratégie hybride :
//    - Non connecté → panier local (localStorage)
//    - Connecté     → panier synchronisé avec le backend BDD
// ═══════════════════════════════════════════════════════════
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cartService } from '@/services/api'
import { useAuthStore } from './auth'

export const useCartStore = defineStore('cart', () => {

  // ── State ─────────────────────────────────────────────────
  const items      = ref([])
  const isOpen     = ref(false)
  const isLoading  = ref(false)
  const isSynced   = ref(false) // true = synchro BDD effectuée

  // ── Getters ───────────────────────────────────────────────
  const totalItems  = computed(() => items.value.reduce((s, i) => s + i.quantity, 0))
  const totalAmount = computed(() => items.value.reduce((s, i) => s + (i.price * i.quantity), 0))
  const isEmpty     = computed(() => items.value.length === 0)
  const formattedTotal = computed(() =>
    new Intl.NumberFormat('fr-CM').format(totalAmount.value) + ' FCFA'
  )

  // ── Persistance locale (non connecté) ─────────────────────
  function loadLocal() {
    const saved = localStorage.getItem('edv_cart')
    if (saved) items.value = JSON.parse(saved)
  }
  function persistLocal() {
    localStorage.setItem('edv_cart', JSON.stringify(items.value))
  }
  function clearLocal() {
    localStorage.removeItem('edv_cart')
  }

  // ── Synchronisation avec le backend ───────────────────────
  // Appelé après la connexion pour récupérer le panier BDD
  async function syncWithBackend() {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) { loadLocal(); return }

    try {
      isLoading.value = true
      const { data } = await cartService.get()
      // data.data = { id, items, subtotal, deliveryCost, total, itemCount }
      items.value = data.data.items.map(item => ({
        id:       item.product.id,
        name:     item.product.name,
        price:    item.price,
        quantity: item.quantity,
        image:    item.product.images?.[0]?.url || null,
        type:     item.product.type || '',
      }))
      isSynced.value = true
      clearLocal() // Vider le localStorage une fois synchro BDD
    } catch {
      // Fallback sur le panier local si la synchro échoue
      loadLocal()
    } finally {
      isLoading.value = false
    }
  }

  // ── Ajouter un article ────────────────────────────────────
  async function addItem(product, quantity = 1) {
    const authStore = useAuthStore()

    if (authStore.isAuthenticated) {
      // Mode connecté → appel BDD
      try {
        const { data } = await cartService.addItem(product.id, quantity)
        items.value = data.data.items.map(item => ({
          id: item.product.id, name: item.product.name,
          price: item.price, quantity: item.quantity,
          image: item.product.images?.[0]?.url || null,
          type:  item.product.type || '',
        }))
      } catch (err) {
        throw err // Remonter l'erreur (ex: stock insuffisant)
      }
    } else {
      // Mode non connecté → panier local
      const existing = items.value.find(i => i.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        items.value.push({
          id: product.id, name: product.name,
          price: product.price, quantity,
          image: product.image || null, type: product.type || '',
        })
      }
      persistLocal()
    }
  }

  // ── Supprimer un article ──────────────────────────────────
  async function removeItem(productId) {
    const authStore = useAuthStore()

    if (authStore.isAuthenticated) {
      const { data } = await cartService.removeItem(productId)
      items.value = data.data.items.map(item => ({
        id: item.product.id, name: item.product.name,
        price: item.price, quantity: item.quantity,
        image: item.product.images?.[0]?.url || null,
        type:  item.product.type || '',
      }))
    } else {
      items.value = items.value.filter(i => i.id !== productId)
      persistLocal()
    }
  }

  // ── Modifier la quantité ──────────────────────────────────
  async function updateQuantity(productId, quantity) {
    const authStore = useAuthStore()

    if (quantity <= 0) { await removeItem(productId); return }

    if (authStore.isAuthenticated) {
      const { data } = await cartService.updateItem(productId, quantity)
      items.value = data.data.items.map(item => ({
        id: item.product.id, name: item.product.name,
        price: item.price, quantity: item.quantity,
        image: item.product.images?.[0]?.url || null,
        type:  item.product.type || '',
      }))
    } else {
      const item = items.value.find(i => i.id === productId)
      if (item) { item.quantity = quantity; persistLocal() }
    }
  }

  // ── Vider le panier ───────────────────────────────────────
  async function clearCart() {
    const authStore = useAuthStore()
    if (authStore.isAuthenticated) {
      await cartService.clear()
    }
    items.value = []
    clearLocal()
  }

  // ── UI ────────────────────────────────────────────────────
  const toggleCart = () => { isOpen.value = !isOpen.value }
  const openCart   = () => { isOpen.value = true }
  const closeCart  = () => { isOpen.value = false }

  // Charger le panier local au démarrage (avant connexion)
  loadLocal()

  return {
    items, isOpen, isLoading, isSynced,
    totalItems, totalAmount, formattedTotal, isEmpty,
    addItem, removeItem, updateQuantity, clearCart,
    syncWithBackend, toggleCart, openCart, closeCart,
  }
})