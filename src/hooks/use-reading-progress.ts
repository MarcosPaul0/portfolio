import { useEffect, useRef } from 'react'

/** Scales the returned element horizontally to the fraction of the page already scrolled. */
export function useReadingProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      if (ref.current) ref.current.style.transform = `scaleX(${fraction})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return ref
}
