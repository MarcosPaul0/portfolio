import { useEffect, useState, type RefObject } from 'react'

/** True from the first time the element is 50px inside the window; it never goes back. */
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
      { rootMargin: '-50px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return inView
}
