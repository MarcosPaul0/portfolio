import { useEffect, type RefObject } from 'react'

import { useMediaQuery } from './use-media-query'

const CELL = 56
const STEP = CELL / 4
const PERIOD = 8000
const TURN = 2 * Math.PI
// Longest step between two frames: after a pause the net goes on from where it was.
const MAX_FRAME = 100

const PUSH = 12
const REACH = 160
// Time for the push to build up when the mouse arrives, and to fade when it leaves.
const PUSH_TIME = 600
// How far behind the mouse the push follows it: a fast mouse does not make the net jump.
const FOLLOW_TIME = 120

type Point = { x: number; y: number }

/** Where the wave takes the point that rests at (x, y): at most 8px away, same place every 8s. */
export function sway(x: number, y: number, elapsed: number): Point {
  const phase = (elapsed / PERIOD) * TURN
  return {
    x: x + 4 * Math.sin(phase + y / 170 + x / 420),
    y: y + 6.9 * Math.sin(phase + x / 210 - y / 330),
  }
}

/** How far a mouse at `mouse` pushes the point (x, y) away: at most 12px, nothing from 160px on. */
export function push(x: number, y: number, mouse: Point): Point {
  const dx = x - mouse.x
  const dy = y - mouse.y
  const distance = Math.hypot(dx, dy)
  if (distance === 0 || distance >= REACH) return { x: 0, y: 0 }
  // Zero under the mouse and at the edge of its reach, full at a third of the way.
  const near = distance / REACH
  const amount = PUSH * 6.75 * near * (1 - near) ** 2
  return { x: (dx / distance) * amount, y: (dy / distance) * amount }
}

function drawNet(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  place: (x: number, y: number) => Point,
) {
  // One cell beyond each edge, so the moving net never uncovers a border.
  const line = (pointAt: (along: number) => Point, length: number) => {
    for (let along = -CELL; along <= length + CELL; along += STEP) {
      const { x, y } = pointAt(along)
      if (along === -CELL) context.moveTo(x, y)
      else context.lineTo(x, y)
    }
  }

  // The half pixel puts a line at rest exactly over the one of the CSS grid.
  context.beginPath()
  for (let x = -CELL; x <= width + CELL; x += CELL) line((y) => place(x + 0.5, y), height)
  context.stroke()
  context.beginPath()
  for (let y = -CELL; y <= height + CELL; y += CELL) line((x) => place(x, y + 0.5), width)
  context.stroke()
}

/**
 * Draws the hero grid as a swaying net while it is on screen, pushed away by a mouse anywhere
 * over the hero (the section around the canvas). The parent of the canvas gets
 * data-swaying, which hides its CSS grid; without canvas or with reduced motion that grid stays.
 */
export function useNetCanvas(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const canvas = canvasRef.current
    const layer = canvas?.parentElement
    const hero = layer?.parentElement
    const context = canvas?.getContext('2d')
    if (!canvas || !layer || !hero || !context || reducedMotion) return

    const color = getComputedStyle(canvas).getPropertyValue('--border')
    let frame = 0
    let last: number | undefined
    let elapsed = 0
    let target: Point = { x: 0, y: 0 }
    let mouse = target
    let over = false
    let progress = 0

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const passed = Math.min(now - (last ?? now), MAX_FRAME)
      elapsed += passed
      last = now

      const follow = 1 - Math.exp(-passed / FOLLOW_TIME)
      mouse = {
        x: mouse.x + (target.x - mouse.x) * follow,
        y: mouse.y + (target.y - mouse.y) * follow,
      }
      progress = Math.min(Math.max(progress + (over ? passed : -passed) / PUSH_TIME, 0), 1)
      const strength = progress * progress * (3 - 2 * progress)

      const { clientWidth: width, clientHeight: height } = canvas
      const scale = Math.min(window.devicePixelRatio, 2)
      // Assigning a size clears the canvas and resets its state.
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.scale(scale, scale)
      context.strokeStyle = color
      context.lineWidth = 1
      drawNet(context, width, height, (x, y) => {
        const point = sway(x, y, elapsed)
        const away = push(x, y, mouse)
        return { x: point.x + away.x * strength, y: point.y + away.y * strength }
      })
      layer.toggleAttribute('data-swaying', true)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const box = canvas.getBoundingClientRect()
      target = { x: event.clientX - box.left, y: event.clientY - box.top }
      if (progress === 0) mouse = target
      over = true
    }
    const onLeave = () => {
      over = false
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = undefined
    }

    const observer = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1].isIntersecting
      if (!visible) stop()
      else if (!frame) frame = requestAnimationFrame(draw)
    })
    observer.observe(layer)

    return () => {
      observer.disconnect()
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      stop()
      layer.removeAttribute('data-swaying')
      canvas.width = 0
    }
  }, [canvasRef, reducedMotion])
}
