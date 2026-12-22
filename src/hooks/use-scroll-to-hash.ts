import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

function sectionFor(hash: string) {
  return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
}

/**
 * React Router does not scroll to a hash, and the CSS `scroll-behavior` alone does not
 * reliably animate in-page links (the mobile menu closes mid-scroll, some browsers ignore
 * it). Clicks on `#section` links become router navigations, and every navigation with a
 * hash — clicked or arrived at — smoothly brings the target section into view.
 */
export function useScrollToHash() {
  const { hash, key } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    sectionFor(hash)?.scrollIntoView({ behavior: scrollBehavior() })
  }, [hash, key])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const linkHash = (event.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? ''
      if (!linkHash.startsWith('#') || !sectionFor(linkHash)) return

      event.preventDefault()
      navigate({ hash: linkHash }, { replace: linkHash === hash })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [hash, navigate])
}
