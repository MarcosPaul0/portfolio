import { fireEvent } from '@testing-library/react'
import { vi } from 'vitest'

/**
 * jsdom has no media playback. This keeps the real `paused` state: play() only starts
 * once the "browser" has data, which a test delivers with `deliver(video)`.
 */
export function fakePlayback({ ready }: { ready: boolean }) {
  const playing = new WeakSet<HTMLMediaElement>()
  const loaded = new WeakSet<HTMLMediaElement>()
  const proto = HTMLMediaElement.prototype
  const hasData = (video: HTMLMediaElement) => ready || loaded.has(video)

  vi.spyOn(proto, 'paused', 'get').mockImplementation(function (this: HTMLMediaElement) {
    return !playing.has(this)
  })
  vi.spyOn(proto, 'readyState', 'get').mockImplementation(function (this: HTMLMediaElement) {
    return hasData(this) ? 4 : 0
  })
  vi.spyOn(proto, 'play').mockImplementation(async function (this: HTMLMediaElement) {
    playing.add(this)
    if (hasData(this)) fireEvent.playing(this)
  })
  vi.spyOn(proto, 'pause').mockImplementation(function (this: HTMLMediaElement) {
    if (playing.delete(this)) fireEvent.pause(this)
  })

  return {
    deliver(video: HTMLMediaElement) {
      loaded.add(video)
      if (playing.has(video)) fireEvent.playing(video)
    },
  }
}

/** Makes matchMedia answer true to the queries that contain one of `features`. */
export function matchMedia(...features: string[]) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: features.some((feature) => query.includes(feature)),
    addEventListener() {},
    removeEventListener() {},
  }))
}
