import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

import { FakeIntersectionObserver } from './intersection'

// jsdom does not implement scrollIntoView.
Element.prototype.scrollIntoView = function scrollIntoView() {}

// jsdom has no layout, so tests say what is on screen with intersect().
globalThis.IntersectionObserver = FakeIntersectionObserver

afterEach(() => {
  cleanup()
})
