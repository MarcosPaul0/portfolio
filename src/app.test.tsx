import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { renderApp } from '@/test/render-app'

describe('home page', () => {
  it('HERO-01 shows the name as h1 and the headline', () => {
    renderApp('/')

    expect(
      screen.getByRole('heading', { level: 1, name: 'Marcos Paulo' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Engenheiro de software full stack · .NET, Node.js e React · rumo a AI Engineer',
      ),
    ).toBeInTheDocument()
  })

  it('HERO-03 shows the photo imported from src/assets with its alt text', () => {
    renderApp('/')

    const photo = screen.getByRole('img', { name: 'Foto de Marcos Paulo' })
    expect(photo.getAttribute('src')).toMatch(/src\/assets\/marcos-paulo\.jpg$/)
  })

  it('PAGE-04 renders none of the old template placeholder texts', () => {
    const { container } = renderApp('/')
    const text = container.textContent ?? ''

    expect(text).not.toContain('Olá, eu sou desenvolvedor.')
    expect(text).not.toMatch(/©\s*\d{4}\s*Portfólio/)
  })
})
