import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Renders nothing. Each time the URL path changes, it scrolls back to the top,
// the way a normal website does when you open a new page.
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}
