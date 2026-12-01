import { useState, useEffect } from 'react'

// Works like useState, but the value survives page refreshes (cart, wishlist).
export default function useLocalStorage(key, initial) {
  const [val, setVal] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(val)) } catch { /* storage full or blocked: ignore */ }
  }, [key, val])
  return [val, setVal]
}
