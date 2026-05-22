// Scrolls to top on every route change.
// Also handles in-page hash navigation (e.g. /#summer-fest).
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollRestorer = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Small delay so the page has time to render before scrolling
      const timer = setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
      return () => clearTimeout(timer)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export default ScrollRestorer
