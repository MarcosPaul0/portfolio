import { useEffect, useState, type RefObject } from 'react'

/**
 * True from the first time half of the element has scrolled above the bottom 15% of the
 * window, so its entrance is seen and not spent at the edge. It never goes back.
 */
export function useInView(ref: RefObject<Element | null>): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setInView(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.5 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return inView
}
