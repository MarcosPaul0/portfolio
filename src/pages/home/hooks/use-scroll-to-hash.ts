import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** React Router does not scroll to a hash; this brings the target section into view. */
export function useScrollToHash() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    target?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])
}
