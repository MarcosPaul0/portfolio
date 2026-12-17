import { useEffect, useRef, useState, type FocusEvent } from 'react'

import { useMediaQuery } from './use-media-query'

export type PreviewPhase = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

/**
 * Playback of a card preview. With a mouse it follows hover and focus; with reduced
 * motion or on a touch screen only `toggle` starts it (MEDIA-06).
 */
export function useProjectPreview() {
  const manual = useMediaQuery('(prefers-reduced-motion: reduce), (hover: none)')
  const videoRef = useRef<HTMLVideoElement>(null)
  const interest = useRef({ hover: false, focus: false })
  const [phase, setPhase] = useState<PreviewPhase>('idle')
  const [started, setStarted] = useState(false)
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      setOnScreen(true)
      observer.disconnect()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const play = () => {
    const video = videoRef.current
    if (!video) return
    if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) setPhase('loading')
    // Rejected when a pause interrupts it or the browser blocks it; a broken file fires onError.
    video.play().catch(() => setPhase((current) => (current === 'loading' ? 'idle' : current)))
  }
  const pause = () => videoRef.current?.pause()

  useEffect(() => {
    if (manual) videoRef.current?.pause()
  }, [manual])

  const follow = (change: Partial<{ hover: boolean; focus: boolean }>) => {
    Object.assign(interest.current, change)
    if (manual) return
    if (interest.current.hover || interest.current.focus) play()
    else pause()
  }

  return {
    phase,
    started,
    manual,
    toggle: () => (phase === 'playing' || phase === 'loading' ? pause() : play()),
    cardProps: {
      onMouseEnter: () => follow({ hover: true }),
      onMouseLeave: () => follow({ hover: false }),
      onFocus: () => follow({ focus: true }),
      onBlur: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) follow({ focus: false })
      },
    },
    videoProps: {
      ref: videoRef,
      preload: onScreen ? 'auto' : 'none',
      onPlaying: () => {
        setStarted(true)
        setPhase('playing')
      },
      onPause: () => setPhase((current) => (current === 'error' ? current : 'paused')),
      onError: () => setPhase('error'),
    },
  } as const
}

export type ProjectPreview = ReturnType<typeof useProjectPreview>
