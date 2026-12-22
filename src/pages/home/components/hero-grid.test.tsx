import { readFileSync } from 'node:fs'
import path from 'node:path'

import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { intersect } from '@/test/intersection'

import { push, sway } from '../hooks/use-net-canvas'
import { HeroGrid } from './hero-grid'
import { HeroSection } from './hero-section'

type Point = { x: number; y: number }

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

function crossings(width = 1280, height = 760): Point[] {
  const points: Point[] = []
  for (let x = 0; x <= width; x += 56) for (let y = 0; y <= height; y += 56) points.push({ x, y })
  return points
}

/** What the page has drawn last: every line of the net, as the points it goes through. */
let lines: Point[][]
let stroke: { color: unknown; width: unknown }
let size: { width: number; height: number }
let frames: Map<number, FrameRequestCallback>
let now: number
let reduced: { matches: boolean; listeners: Set<() => void> }

function runFrames(ms: number) {
  for (const end = now + ms; now < end; ) {
    now += 16
    const due = [...frames.values()]
    frames.clear()
    due.forEach((callback) => callback(now))
  }
}

function setReducedMotion(matches: boolean) {
  reduced.matches = matches
  act(() => reduced.listeners.forEach((listener) => listener()))
}

beforeEach(() => {
  lines = []
  size = { width: 1280, height: 760 }
  frames = new Map()
  now = 0
  reduced = { matches: false, listeners: new Set() }
  let nextFrame = 1

  const context = {
    strokeStyle: '' as unknown,
    lineWidth: 0 as unknown,
    scale() {},
    beginPath() {},
    moveTo: (x: number, y: number) => lines.push([{ x, y }]),
    lineTo: (x: number, y: number) => lines[lines.length - 1].push({ x, y }),
    stroke() {
      stroke = { color: this.strokeStyle, width: this.lineWidth }
    },
  }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as never)
  vi.spyOn(HTMLCanvasElement.prototype, 'width', 'set').mockImplementation(() => {
    lines = []
  })
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(() => size.width)
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockImplementation(() => size.height)
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(nextFrame, callback)
    return nextFrame++
  })
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id))
  vi.stubGlobal('matchMedia', (query: string) => ({
    get matches() {
      return query.includes('reduced-motion') && reduced.matches
    },
    addEventListener: (_: string, listener: () => void) => reduced.listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => reduced.listeners.delete(listener),
  }))
  document.documentElement.style.setProperty('--border', 'oklch(1 0 0 / 10%)')
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.documentElement.removeAttribute('style')
})

function renderGrid() {
  const { container } = render(<HeroGrid />)
  return container.firstElementChild as HTMLElement
}

describe('hero grid', () => {
  it('GRID-01 moves every crossing, at most 8px from its rest, and repeats every 8s', () => {
    for (const rest of crossings()) {
      const path = Array.from({ length: 81 }, (_, i) => sway(rest.x, rest.y, i * 100))
      const furthest = Math.max(...path.map((point) => distance(point, rest)))
      expect(furthest).toBeLessThanOrEqual(8)
      expect(furthest).toBeGreaterThan(4)
      expect(distance(path[0], path[80])).toBeLessThan(1e-6)
    }
  })

  it('GRID-01 the drawing on the page moves and is back at the same place 8s later', () => {
    const grid = renderGrid()
    intersect(grid, true)
    runFrames(16)
    const start = lines
    runFrames(2000)
    expect(distance(lines[5][5], start[5][5])).toBeGreaterThan(0.5)
    runFrames(6000)
    expect(distance(lines[5][5], start[5][5])).toBeLessThan(1e-6)
  })

  it('GRID-02 neighbouring crossings move by different amounts, so the lines bend', () => {
    const shift = (x: number, y: number, t: number) => {
      const point = sway(x, y, t)
      return { x: point.x - x, y: point.y - y }
    }
    const cycle = Array.from({ length: 80 }, (_, i) => i * 100)
    for (const { x, y } of crossings()) {
      for (const [nextX, nextY] of [[x + 56, y], [x, y + 56]]) {
        const differences = cycle.map((t) => distance(shift(x, y, t), shift(nextX, nextY, t)))
        expect(Math.max(...differences)).toBeGreaterThan(1)
      }
    }
  })

  it('GRID-03 draws 1px lines in --border, 56px apart, under the current mask', () => {
    const grid = renderGrid()
    intersect(grid, true)
    runFrames(16)

    expect(stroke).toEqual({ color: 'oklch(1 0 0 / 10%)', width: 1 })
    // Over a whole cycle the wave averages out to the position at rest.
    const samples = Array.from({ length: 100 }, () => {
      runFrames(80)
      return lines.slice(0, 3).map((line) => line[8].x)
    })
    const rest = [0, 1, 2].map((i) => samples.reduce((sum, xs) => sum + xs[i], 0) / 100)
    expect(rest[1] - rest[0]).toBeCloseTo(56, 1)
    expect(rest[2] - rest[1]).toBeCloseTo(56, 1)

    const css = readFileSync(path.join(process.cwd(), 'src/index.css'), 'utf8')
    const utility = css.slice(css.indexOf('@utility bg-hero-grid'))
    expect(grid).toHaveClass('bg-hero-grid')
    expect(utility).toMatch(/^[^}]*background-size: 56px 56px;/)
    expect(utility).toMatch(
      /^[^}]*mask-image: radial-gradient\(ellipse 70% 80% at 70% 30%, #000 10%, transparent 75%\);/,
    )
  })

  it('GRID-04 stays behind the content, hidden from screen readers and from the pointer', () => {
    const { container } = render(<HeroSection />)
    const layer = container.querySelector('canvas')!.parentElement!

    expect(layer).toHaveAttribute('aria-hidden', 'true')
    expect(layer).toHaveClass('pointer-events-none')
    expect(container.querySelector('section')!.firstElementChild).toBe(layer)
    expect(layer.nextElementSibling).toHaveClass('relative')
  })

  it('GRID-05 shows the static grid with reduced motion, also when it changes on the open page', () => {
    reduced.matches = true
    const grid = renderGrid()
    intersect(grid, true)
    runFrames(100)
    expect(lines).toEqual([])
    expect(grid).not.toHaveAttribute('data-swaying')

    setReducedMotion(false)
    intersect(grid, true)
    runFrames(100)
    expect(lines).not.toEqual([])
    expect(grid).toHaveAttribute('data-swaying')

    setReducedMotion(true)
    runFrames(100)
    expect(lines).toEqual([])
    expect(grid).not.toHaveAttribute('data-swaying')
  })

  it('GRID-06 draws no frame while off screen and goes on from the same place when back', () => {
    const grid = renderGrid()
    runFrames(100)
    expect(lines).toEqual([])

    intersect(grid, true)
    runFrames(500)
    const before = lines
    intersect(grid, false)
    runFrames(3000)
    expect(lines).toBe(before)
    expect(frames.size).toBe(0)

    intersect(grid, true)
    runFrames(16)
    expect(lines).not.toBe(before)
    expect(distance(lines[5][5], before[5][5])).toBeLessThan(1)
  })

  it('GRID-07 covers the whole hero after the window changes size', () => {
    const grid = renderGrid()
    intersect(grid, true)
    for (const next of [{ width: 1280, height: 760 }, { width: 1903, height: 1111 }, { width: 375, height: 1300 }]) {
      size = next
      runFrames(16)
      const points = lines.flat()
      expect(Math.min(...points.map((p) => p.x))).toBeLessThan(0)
      expect(Math.min(...points.map((p) => p.y))).toBeLessThan(0)
      // Each line crosses the hero from edge to edge, and lines exist past both far edges.
      const vertical = lines.filter((line) => line[line.length - 1].y - line[0].y > next.height)
      const horizontal = lines.filter((line) => line[line.length - 1].x - line[0].x > next.width)
      expect(vertical.some((line) => line.every((p) => p.x > next.width - 56))).toBe(true)
      expect(horizontal.some((line) => line.every((p) => p.y > next.height - 56))).toBe(true)
    }
  })

  it('GRID-08 keeps the static grid when the browser has no 2D canvas', () => {
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null)
    const grid = renderGrid()
    intersect(grid, true)
    runFrames(100)

    expect(grid).toHaveClass('bg-hero-grid')
    expect(grid).not.toHaveAttribute('data-swaying')
  })

  /** The hero after `ms` of animation, and how far its net is from the wave alone. */
  function renderHero() {
    const { container } = render(<HeroSection />)
    const section = container.querySelector('section')!
    intersect(container.querySelector('canvas')!.parentElement!, true)
    // The first frame only starts the clock.
    runFrames(16)
    const pushed = () => {
      const elapsed = now - 16
      // Vertical lines come first, one every 56px from x = -56, with a point every 14px.
      return lines.slice(0, 24).flatMap((line, i) =>
        line.map((point, j) => {
          const rest = { x: (i - 1) * 56 + 0.5, y: j * 14 - 56 }
          const wave = sway(rest.x, rest.y, elapsed)
          return { rest, by: { x: point.x - wave.x, y: point.y - wave.y } }
        }),
      )
    }
    const furthest = () => Math.max(...pushed().map(({ by }) => Math.hypot(by.x, by.y)))
    return { section, pushed, furthest }
  }

  it('GRID-09 pushes away from the mouse every crossing under 160px, by at most 12px', () => {
    const mouse = { x: 600, y: 300 }
    for (const point of crossings()) {
      const away = push(point.x, point.y, mouse)
      const amount = Math.hypot(away.x, away.y)
      expect(amount).toBeLessThanOrEqual(12)
      if (distance(point, mouse) >= 160) expect(amount).toBe(0)
      else {
        expect(amount).toBeGreaterThan(0)
        expect(distance({ x: point.x + away.x, y: point.y + away.y }, mouse)).toBeCloseTo(
          distance(point, mouse) + amount,
        )
      }
    }
  })

  it.each(['the background', 'the title', 'the photo'])('GRID-09 the net reacts to a mouse over %s', (place) => {
    const { section, pushed, furthest } = renderHero()
    const target = {
      'the background': section,
      'the title': screen.getByRole('heading', { level: 1 }),
      'the photo': screen.getByRole('img'),
    }[place]!
    expect(furthest()).toBeLessThan(1e-6)

    fireEvent.pointerMove(target, { pointerType: 'mouse', clientX: 600, clientY: 300 })
    runFrames(1000)

    expect(furthest()).toBeGreaterThan(10)
    expect(furthest()).toBeLessThanOrEqual(12)
    for (const { rest, by } of pushed()) {
      const outward = by.x * (rest.x - 600) + by.y * (rest.y - 300)
      if (distance(rest, { x: 600, y: 300 }) < 159) expect(outward).toBeGreaterThan(0)
      else expect(Math.hypot(by.x, by.y)).toBeLessThan(0.01)
    }
  })

  it('GRID-10 goes back to the wave alone within 1s after the mouse leaves, without a jump', () => {
    const { section, furthest } = renderHero()
    fireEvent.pointerMove(section, { pointerType: 'mouse', clientX: 600, clientY: 300 })
    runFrames(1000)

    fireEvent.pointerLeave(section, { pointerType: 'mouse' })
    const start = now
    let previous = furthest()
    while (now - start < 990) {
      runFrames(16)
      const current = furthest()
      expect(previous - current).toBeLessThan(1)
      expect(current).toBeLessThanOrEqual(previous + 1e-6)
      previous = current
    }
    expect(previous).toBeLessThan(1e-6)
  })

  it('GRID-11 a touch on the hero leaves only the wave', () => {
    const { section, furthest } = renderHero()
    fireEvent.pointerDown(section, { pointerType: 'touch', clientX: 600, clientY: 300 })
    fireEvent.pointerMove(section, { pointerType: 'touch', clientX: 610, clientY: 320 })
    runFrames(1000)

    expect(furthest()).toBeLessThan(1e-6)
  })
})
