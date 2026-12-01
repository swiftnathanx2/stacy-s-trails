import { useState, useEffect } from 'react'

// Returns `value`, but only after it has stopped changing for `ms` milliseconds.
// Used so typing in the search box does not re-filter on every single keystroke.
export default function useDebounce(value, ms = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms)
    return () => clearTimeout(t) // cancel the old timer if value changes again
  }, [value, ms])
  return debounced
}
