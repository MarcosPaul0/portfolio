import { useCallback, useEffect, useRef, useState } from 'react'

export type CopyState = 'idle' | 'loading' | 'success' | 'error'

const LOADING_DELAY = 150
const SUCCESS_TIME = 2000
const ERROR_TIME = 4000

/** Copies a text and reports each step; a copy faster than 150ms never shows "loading". */
export function useCopyToClipboard(onError: () => void) {
  const [state, setState] = useState<CopyState>('idle')
  const pending = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      clearTimeout(timer.current)
    }
  }, [])

  const copy = useCallback(
    async (text: string) => {
      if (pending.current) return
      pending.current = true
      clearTimeout(timer.current)
      setState((current) => (current === 'error' ? 'idle' : current))
      timer.current = setTimeout(() => setState('loading'), LOADING_DELAY)

      // navigator.clipboard is undefined outside a secure context: that rejects too.
      const copied = await Promise.resolve()
        .then(() => navigator.clipboard.writeText(text))
        .then(
          () => true,
          () => false,
        )

      pending.current = false
      if (!mounted.current) return
      clearTimeout(timer.current)
      setState(copied ? 'success' : 'error')
      if (!copied) onError()
      timer.current = setTimeout(() => setState('idle'), copied ? SUCCESS_TIME : ERROR_TIME)
    },
    [onError],
  )

  return { state, copy }
}
