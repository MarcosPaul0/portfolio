import { useRef } from 'react'

import { useNetCanvas } from '../hooks/use-net-canvas'

export function HeroGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useNetCanvas(canvasRef)

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid">
      <canvas ref={canvasRef} className="size-full" />
    </div>
  )
}
