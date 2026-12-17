const observers = new Set<FakeIntersectionObserver>()

export class FakeIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly scrollMargin = ''
  readonly thresholds = []
  readonly targets = new Set<Element>()
  readonly callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    observers.add(this)
  }
  observe(target: Element) {
    this.targets.add(target)
  }
  unobserve(target: Element) {
    this.targets.delete(target)
  }
  disconnect() {
    this.targets.clear()
    observers.delete(this)
  }
  takeRecords() {
    return []
  }
}

/** Tells every observer of `target` that it entered or left the screen. */
export function intersect(target: Element, isIntersecting: boolean) {
  for (const observer of [...observers]) {
    if (!observer.targets.has(target)) continue
    observer.callback([{ target, isIntersecting } as IntersectionObserverEntry], observer)
  }
}
