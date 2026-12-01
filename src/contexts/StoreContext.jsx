import { createContext, useContext, useReducer, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { filtersReducer, initialFilters } from './filtersReducer'
import { PRODUCTS } from '../data/products'
import { unitPrice } from '../utils/format'

// A context is a shared "box" any component can read from, without passing props down every level.
const StoreContext = createContext(null)

// Components call useStore() to get everything in the box (cart, wishlist, filters, ...).
export const useStore = () => useContext(StoreContext)

export function StoreProvider({ children }) {
  const [cart, setCart] = useLocalStorage('st-cart', [])
  const [wish, setWish] = useLocalStorage('st-wish', [])
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters)
  const [ui, setUi] = useState({ cart: false, menu: false, search: false, filters: false })
  const [toast, setToast] = useState('')

  // Show a small message at the bottom of the screen for 2.2 seconds.
  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2200) }

  const addToCart = (p, len, den, cap, qty = 1) => {
    // Same product + same length/density/cap = same cart line, so we just raise its quantity.
    const key = [p.id, len, den, cap].join('|')
    setCart((c) => c.find((i) => i.key === key)
      ? c.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      : [...c, { key, id: p.id, len, den, cap, qty }])
    setUi((u) => ({ ...u, cart: true })) // open the cart drawer
  }

  // Set a quantity. Going below 1 removes the line.
  const setQty = (key, q) => setCart((c) => (q < 1 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty: q } : i))))

  const toggleWish = (id) => {
    setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))
    flash(wish.includes(id) ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  // Derived values: computed from the cart each time, never stored separately.
  // flatMap lets us skip a cart line whose product no longer exists (e.g. old data in localStorage).
  const items = cart.flatMap((i) => {
    const p = PRODUCTS.find((x) => x.id === i.id)
    return p ? [{ ...i, p, price: unitPrice(p, i.len, i.den) }] : []
  })
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  const value = { cart, items, subtotal, count, addToCart, setQty, clearCart: () => setCart([]), wish, toggleWish, filters, dispatch, ui, setUi, flash }

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] glass-dark text-ivory px-5 py-3 rounded-full text-sm">{toast}</div>
      )}
    </StoreContext.Provider>
  )
}
