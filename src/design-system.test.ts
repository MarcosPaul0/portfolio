import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { buttonVariants } from '@/components/ui/button'

const srcDir = path.resolve(__dirname)
const css = readFileSync(path.join(srcDir, 'index.css'), 'utf8')

function rootTokens(source: string): Map<string, string> {
  const block = source.match(/:root\s*\{([^}]*)\}/)?.[1] ?? ''
  const tokens = new Map<string, string>()
  for (const [, name, value] of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    tokens.set(name, value.trim())
  }
  return tokens
}

function resolve(tokens: Map<string, string>, name: string): string {
  const value = tokens.get(name)
  if (!value) throw new Error(`token ${name} is not defined in :root`)
  const ref = value.match(/^var\((--[\w-]+)\)$/)
  return ref ? resolve(tokens, ref[1]) : value
}

// Hex (#rrggbb) -> linear sRGB -> WCAG relative luminance.
function hexLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// OKLCH -> linear sRGB (Björn Ottosson's matrices) -> WCAG relative luminance.
function luminance(color: string): number {
  if (/^#[0-9a-fA-F]{6}$/.test(color)) return hexLuminance(color)
  const match = color.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/)
  if (!match) throw new Error(`not an opaque oklch() or #rrggbb color: ${color}`)
  const [L, C, h] = match.slice(1).map(Number)
  const a = C * Math.cos((h * Math.PI) / 180)
  const b = C * Math.sin((h * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const clamp = (x: number) => Math.min(1, Math.max(0, x))
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl
}

function contrast(fg: string, bg: string): number {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const tokens = rootTokens(css)

describe('design tokens', () => {
  it('DS-02 defines the dark tokens with at least 4.5:1 text contrast', () => {
    for (const name of ['--background', '--foreground', '--card', '--primary', '--muted-foreground', '--border']) {
      expect(tokens.has(name), name).toBe(true)
    }
    const bg = resolve(tokens, '--background')
    expect(luminance(bg)).toBeLessThan(0.05)
    expect(contrast(resolve(tokens, '--foreground'), bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(resolve(tokens, '--muted-foreground'), bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(resolve(tokens, '--primary'), bg)).toBeGreaterThanOrEqual(4.5)
  })

  it('DS-02 has no light palette that a component could inherit', () => {
    expect(css).not.toMatch(/^\.dark\s*\{/m)
    expect(css.match(/:root\s*\{/g)).toHaveLength(1)
  })

  it('DS-03 derives the accent from a single --brand token', () => {
    expect(css.match(/--brand\s*:/g)).toHaveLength(1)
    expect(tokens.get('--primary')).toBe('var(--brand)')
    expect(tokens.get('--ring')).toBe('var(--brand)')
    const brand = tokens.get('--brand')!
    expect(brand).toMatch(/^(oklch\(|#[0-9a-fA-F]{6}$)/)
    const others = [...tokens].filter(([name]) => name !== '--brand')
    expect(others.filter(([, value]) => value === brand)).toEqual([])
  })
})

describe('motion tokens', () => {
  it('VIS-03 defines the durations, the easings and the mono font', () => {
    for (const [name, value] of [
      ['--dur-instant', '100ms'],
      ['--dur-fast', '160ms'],
      ['--dur-base', '240ms'],
      ['--dur-slow', '320ms'],
      ['--ease-out', 'cubic-bezier(0.2, 0.8, 0.2, 1)'],
      ['--ease-in-out', 'cubic-bezier(0.65, 0, 0.35, 1)'],
      ['--ease-pop', 'cubic-bezier(0.34, 1.4, 0.64, 1)'],
    ]) {
      expect(css, name).toContain(`${name}: ${value};`)
    }
    expect(css).toContain("--font-mono: 'Geist Mono Variable'")
    expect(css).toContain('@import "@fontsource-variable/geist-mono";')
  })

  it('MOT-01 reduced motion cuts every animation and transition to 1ms', () => {
    const block = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'))
    expect(block).toMatch(/^[^{]+\{\s*\*,\s*\*::before,\s*\*::after\s*\{/)
    expect(block).toContain('animation-duration: 1ms !important')
    expect(block).toContain('animation-iteration-count: 1 !important')
    expect(block).toContain('transition-duration: 1ms !important')
  })

  it('MOT-01 scale and lift only apply under motion-safe', () => {
    const unsafe = [...componentFiles(), 'components/ui/button.tsx'].flatMap((file) =>
      stringLiterals(readFileSync(path.join(srcDir, file), 'utf8'))
        .flatMap((literal) => literal.split(/\s+/))
        .filter((token) => /(^|:)(scale-(?!x-)|-translate-y-0\.5$)/.test(token) && !token.startsWith('group-hover/link:') && !token.startsWith('motion-safe:'))
        .map((token) => `${file}: ${token}`),
    )
    expect(unsafe).toEqual([])
  })

  it('MOT-02 links and buttons get a 2px brand ring, 3px away, on keyboard focus', () => {
    expect(css).toMatch(/a,\s*button\s*\{[^}]*outline: 2px solid transparent;[^}]*\}/)
    expect(css).toMatch(
      /a:focus-visible,\s*button:focus-visible\s*\{\s*outline-color: var\(--brand\);\s*outline-offset: 3px;\s*\}/,
    )
  })

  it('MOT-03 every button size offers a 44px touch area', () => {
    expect(buttonVariants({ size: 'default' })).toContain('h-11')
    expect(buttonVariants({ size: 'icon' })).toContain('size-11')
    for (const size of ['sm', 'xs'] as const) {
      expect(buttonVariants({ size })).toContain('after:h-11')
    }
  })
})

// ---- Guards over component code (DS-04, DS-05) ----

const palette =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
const utilities =
  'text|bg|border|ring|ring-offset|from|to|via|fill|stroke|outline|decoration|shadow|accent|caret|divide|placeholder'
const paletteClass = new RegExp(`\\b(?:${utilities})-(?:(?:${palette})-\\d{2,3}|white|black)\\b`)
const colorLiteral = /(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\(/
const styleProp = /\bstyle\s*=\s*\{/

function stringLiterals(code: string): string[] {
  return [...code.matchAll(/'([^'\n]*)'|"([^"\n]*)"|`([^`]*)`/g)].map(
    (m) => m[1] ?? m[2] ?? m[3] ?? '',
  )
}

function colorViolations(code: string): string[] {
  const found: string[] = []
  for (const literal of stringLiterals(code)) {
    const hit = literal.match(paletteClass) ?? literal.match(colorLiteral)
    if (hit) found.push(hit[0])
  }
  return found
}

function arbitraryValueViolations(code: string): string[] {
  const found: string[] = []
  if (styleProp.test(code)) found.push('style={...}')
  for (const literal of stringLiterals(code)) {
    for (const token of literal.split(/\s+/)) {
      if (token.includes('[')) found.push(token)
    }
  }
  return found
}

function componentFiles(): string[] {
  return readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
    .map((file) => file.split(path.sep).join('/'))
    .filter((file) => /\.(ts|tsx)$/.test(file))
    .filter((file) => !/\.test\.tsx?$/.test(file))
    .filter((file) => !file.startsWith('test/'))
    .filter((file) => !file.startsWith('components/ui/'))
}

describe('design-system guards', () => {
  it('DS-04 the color guard catches palette classes and color literals', () => {
    expect(colorViolations(`<p className="text-emerald-400">`)).toEqual(['text-emerald-400'])
    expect(colorViolations(`cn('bg-green-500 p-2')`)).toEqual(['bg-green-500'])
    expect(colorViolations(`const c = '#10b981'`)).toEqual(['#10b981'])
    expect(colorViolations(`const c = "oklch(0.7 0.1 160)"`)).toEqual(['oklch('])
    expect(colorViolations(`<a href="#contato" className="text-primary">`)).toEqual([])
  })

  it('DS-04 no component outside src/components/ui uses a fixed color', () => {
    const files = componentFiles()
    expect(files.length).toBeGreaterThan(0)
    const violations = files.flatMap((file) =>
      colorViolations(readFileSync(path.join(srcDir, file), 'utf8')).map((v) => `${file}: ${v}`),
    )
    expect(violations).toEqual([])
  })

  it('DS-05 the arbitrary-value guard catches bracket classes and style props', () => {
    expect(arbitraryValueViolations(`<p className="text-[13px] p-2">`)).toEqual(['text-[13px]'])
    expect(arbitraryValueViolations(`<p className="[&_svg]:size-4">`)).toEqual(['[&_svg]:size-4'])
    expect(arbitraryValueViolations(`<p style={{ color: 'red' }}>`)).toContain('style={...}')
    expect(arbitraryValueViolations(`<p className="h-(--header-height) p-2">`)).toEqual([])
  })

  it('DS-05 no component outside src/components/ui uses arbitrary values or style', () => {
    const violations = componentFiles().flatMap((file) =>
      arbitraryValueViolations(readFileSync(path.join(srcDir, file), 'utf8')).map(
        (v) => `${file}: ${v}`,
      ),
    )
    expect(violations).toEqual([])
  })
})
