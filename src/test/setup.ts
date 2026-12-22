import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

import { FakeIntersectionObserver } from './intersection'

// jsdom does not implement scrollIntoView.
Element.prototype.scrollIntoView = function scrollIntoView() {}

// jsdom does not implement playback; src/test/media.ts fakes it where a test needs it.
HTMLMediaElement.prototype.play = async () => {}
HTMLMediaElement.prototype.pause = () => {}

// jsdom has no canvas; hero-grid.test.tsx fakes it where the drawing matters.
HTMLCanvasElement.prototype.getContext = () => null

// jsdom has no layout, so tests say what is on screen with intersect().
globalThis.IntersectionObserver = FakeIntersectionObserver

afterEach(() => {
  cleanup()
})
