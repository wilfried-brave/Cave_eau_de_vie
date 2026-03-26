// ═══════════════════════════════════════════════════════════
//  Store CART — Pinia (Composition API)
//  🟡 Panier local (localStorage) · 🔌 API commentée
//  Quand le backend sera prêt : synchroniser avec /cart API
// ═══════════════════════════════════════════════════════════
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
// 🔌 Décommenter quand le backend est prêt :
// import { cartService } from '@/services/api'

export const useCartStore = defineStore('cart', () => {

  // ── State ─────────────────────────────────────────────────
  const items   = ref(JSON.parse(localStorage.getItem('edv_cart') || '[]'))
  const isOpen  = ref(false)
  const isLoading = ref(false)

  // ── Getters ───────────────────────────────────────────────
  const totalItems  = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const totalAmount = computed(() => items.value.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const isEmpty     = computed(() => items.value.length === 0)

  // Formatage prix en FCFA
  const formattedTotal = computed(() =>
    new Intl.NumberFormat('fr-CM').format(totalAmount.value) + ' FCFA'
  )

  // ── Persistance locale ────────────────────────────────────
  function persist() {
    localStorage.setItem('edv_cart', JSON.stringify(items.value))
  }

  // ── Actions ───────────────────────────────────────────────

  /**
   * AJOUTER UN ARTICLE
   * 🟡 Ajout local dans localStorage
   * 🔌 await cartService.addItem(product.id, quantity)
   */
  function addItem(product, quantity = 1) {
    const existing = items.value.find(i => i.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({
        id:       product.id,
        name:     product.name,
        price:    product.price,
        image:    product.image || null,
        type:     product.type || '',
        quantity,
      })
    }
    persist()

    // 🔌 VRAI APPEL — décommenter quand backend prêt
    // try { await cartService.addItem(product.id, quantity) } catch (e) { console.error(e) }
  }

  /**
   * SUPPRIMER UN ARTICLE
   * 🔌 await cartService.removeItem(productId)
   */
  function removeItem(productId) {
    items.value = items.value.filter(i => i.id !== productId)
    persist()

    // 🔌 VRAI APPEL
    // try { await cartService.removeItem(productId) } catch (e) { console.error(e) }
  }

  /**
   * MODIFIER LA QUANTITÉ
   * 🔌 await cartService.updateItem(productId, quantity)
   */
  function updateQuantity(productId, quantity) {
    const item = items.value.find(i => i.id === productId)
    if (!item) return
    if (quantity <= 0) { removeItem(productId); return }
    item.quantity = quantity
    persist()

    // 🔌 VRAI APPEL
    // try { await cartService.updateItem(productId, quantity) } catch (e) { console.error(e) }
  }

  /**
   * VIDER LE PANIER
   * 🔌 await cartService.clear()
   */
  function clearCart() {
    items.value = []
    persist()

    // 🔌 VRAI APPEL
    // try { await cartService.clear() } catch (e) { console.error(e) }
  }

  // ── UI helpers ────────────────────────────────────────────
  const toggleCart  = () => { isOpen.value = !isOpen.value }
  const openCart    = () => { isOpen.value = true }
  const closeCart   = () => { isOpen.value = false }

  return {
    items, isOpen, isLoading,
    totalItems, totalAmount, formattedTotal, isEmpty,
    addItem, removeItem, updateQuantity, clearCart,
    toggleCart, openCart, closeCart,
  }
})