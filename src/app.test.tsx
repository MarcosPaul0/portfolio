import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ExternalLink } from '@/components/external-link'
import { getProfile, getStackGroups, getStudyTopics } from '@/services/profile'
import { intersect } from '@/test/intersection'
import { phonePattern } from '@/test/private-data'
import { renderApp } from '@/test/render-app'

describe('home page', () => {
  it('HERO-01 shows the name as h1 and the headline', () => {
    renderApp('/')

    expect(
      screen.getByRole('heading', { level: 1, name: 'Marcos Paulo' }),
    ).toBeInTheDocument()
    expect(document.getElementById('inicio')).toHaveTextContent(
      'Engenheiro de software full stack · .NET, Node.js e React · rumo a AI Engineer',
    )
  })

  it('HERO-03 shows the photo imported from src/assets with its alt text', () => {
    renderApp('/')

    const photo = screen.getByRole('img', { name: 'Foto de Marcos Paulo' })
    expect(photo.getAttribute('src')).toMatch(/src\/assets\/marcos-paulo\.jpg$/)
  })

  it('HERO-04 shows the status, the call to the projects and the three facts', () => {
    renderApp('/')
    const hero = document.getElementById('inicio')!

    expect(within(hero).getByText('Em transição para AI Engineer')).toBeInTheDocument()
    expect(within(hero).getByRole('link', { name: 'Ver projetos' })).toHaveAttribute('href', '#projetos')
    expect(within(hero).getAllByRole('term').map((dt) => [dt.textContent, dt.nextElementSibling?.textContent])).toEqual([
      ['Experiência', 'Quase 5 anos'],
      ['Hoje', 'HVEX · setor de energia'],
      ['Base', 'Itajubá, MG'],
    ])
  })

  it('HERO-05 frames the photo in 4:5 with its caption', () => {
    renderApp('/')
    const photo = screen.getByRole('img', { name: 'Foto de Marcos Paulo' })

    expect(photo).toHaveClass('aspect-4/5', 'object-cover')
    const caption = photo.closest('figure')!.querySelector('figcaption')!
    expect([...caption.children].map((el) => el.textContent)).toEqual(['Itajubá, MG', 'Full stack · IA'])
  })

  it('PAGE-04 renders none of the old template placeholder texts', () => {
    const { container } = renderApp('/')
    const text = container.textContent ?? ''

    expect(text).not.toContain('Olá, eu sou desenvolvedor.')
    expect(text).not.toMatch(/©\s*\d{4}\s*Portfólio/)
  })
})

describe('links and footer', () => {
  it('HERO-02 links the hero to LinkedIn and GitHub by accessible name', () => {
    renderApp('/')
    const hero = document.getElementById('inicio')!

    expect(
      within(hero).getByRole('link', { name: 'LinkedIn' }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/marcospaul0/')
    expect(within(hero).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/MarcosPaul0',
    )
  })

  it('LINK-01 every link to another domain opens in a new tab with noopener noreferrer', () => {
    const { container } = renderApp('/')
    const external = [
      ...container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]'),
    ]

    expect(external.length).toBeGreaterThan(0)
    for (const link of external) {
      expect(link, link.href).toHaveAttribute('target', '_blank')
      expect(link, link.href).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('LINK-01 ExternalLink keeps same-page and mailto links in the same tab', () => {
    render(
      <>
        <ExternalLink href="#contato">a</ExternalLink>
        <ExternalLink href="mailto:x@y.z">b</ExternalLink>
      </>,
    )
    for (const name of ['a', 'b']) {
      expect(screen.getByRole('link', { name })).not.toHaveAttribute('target')
    }
  })

  it('FOOT-01 the footer shows © <current year> Marcos Paulo', () => {
    renderApp('/')

    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      `© ${new Date().getFullYear()} Marcos Paulo`,
    )
  })
})

describe('back to top', () => {
  it('FOOT-02 the footer links back to the top', () => {
    renderApp('/')

    expect(
      within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Voltar ao topo ↑' }),
    ).toHaveAttribute('href', '#inicio')
  })
})

describe('contact', () => {
  it('CONTACT-01 the contact section links each contact channel with a visible label', () => {
    renderApp('/')
    const contact = document.getElementById('contato')!

    expect(within(contact).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/marcospaul0/',
    )
    expect(within(contact).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/MarcosPaul0',
    )
    expect(within(contact).getAllByRole('link')).toHaveLength(3)
  })

  it('CONTACT-02 the page never contains the phone number from Profile.pdf (nor any phone)', () => {
    const { container } = renderApp('/')
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href') ?? '')

    expect(container.textContent).not.toMatch(phonePattern)
    expect(hrefs.filter((href) => phonePattern.test(href) || href.startsWith('tel:'))).toEqual([])
  })

  it('CONTACT-02 the phone guard recognizes plain and formatted numbers', () => {
    for (const sample of ['35999999999', '(35) 99999-9999', '+55 35 3333-3333']) {
      expect(sample, sample).toMatch(phonePattern)
    }
    expect('Sistemas de Informação (2020 – 2025)').not.toMatch(phonePattern)
  })

  it('CONTACT-03 the contact section links the e-mail with a mailto link', () => {
    renderApp('/')
    const contact = document.getElementById('contato')!

    expect(
      within(contact).getByRole('link', { name: 'marcosphip7@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:marcosphip7@gmail.com')
  })
})

describe('about', () => {
  it('ABOUT-01 the about section shows 1 to 3 paragraphs of the profile text', () => {
    renderApp('/')
    const about = document.getElementById('sobre')!
    const paragraphs = getProfile().about

    expect(paragraphs.length).toBeGreaterThanOrEqual(1)
    expect(paragraphs.length).toBeLessThanOrEqual(3)
    for (const paragraph of paragraphs) {
      expect(within(about).getByText(paragraph)).toBeInTheDocument()
    }
  })

  it('ABOUT-02 the about section shows Portuguese native and English intermediate', () => {
    renderApp('/')
    const about = document.getElementById('sobre')!

    expect(within(about).getByText('Português — nativo')).toBeInTheDocument()
    expect(within(about).getByText('Inglês — intermediário')).toBeInTheDocument()
  })
})

describe('experience', () => {
  it('EXP-03 shows HVEX, the role, "jan 2022 – atual" and the achievements from the profile', () => {
    renderApp('/')
    const section = document.getElementById('experiencia')!
    const text = section.textContent ?? ''

    expect(text).toContain('HVEX')
    expect(text).toContain('Analista Desenvolvedor Pleno')
    expect(within(section).getByText('jan 2022 – atual')).toBeInTheDocument()
    for (const fact of [
      '.NET', 'Node.js', 'Clean Architecture', 'DDD', 'testes',
      'PostgreSQL', 'RabbitMQ', 'Redis', 'React', 'Next.js', 'Docker',
      'GitHub Actions', 'Spec-Driven Development', 'harness engineering',
    ]) {
      expect(text, fact).toContain(fact)
    }
  })

  it('EXP-02 the current job reads "atual" in place of an end date', () => {
    renderApp('/')
    const section = document.getElementById('experiencia')!

    expect(within(section).getByText(/– atual$/)).toBeInTheDocument()
  })

  it('EDU-01 shows the degree inside the experience section', () => {
    renderApp('/')
    const section = document.getElementById('experiencia')!

    expect(
      within(section).getByText(
        'Sistemas de Informação — Universidade Federal de Itajubá (2020 – 2025)',
      ),
    ).toBeInTheDocument()
  })
})

describe('routes', () => {
  it('PAGE-03 /projects redirects to / with the #projetos hash', async () => {
    const { router } = renderApp('/projects')

    expect(router.state.location.pathname).toBe('/')
    expect(router.state.location.hash).toBe('#projetos')
    expect(await screen.findByRole('heading', { level: 2, name: 'O que construí' })).toBeInTheDocument()
  })
})

describe('study and stack', () => {
  it('STUDY-01 the study section is titled "O que estou estudando" and shows each topic with a sentence', () => {
    renderApp('/')
    const section = document.getElementById('estudos')!

    expect(
      within(section).getByRole('heading', { level: 2, name: 'O que estou estudando' }),
    ).toBeInTheDocument()
    for (const topic of getStudyTopics()) {
      expect(within(section).getByRole('heading', { level: 3, name: topic.name })).toBeInTheDocument()
      expect(topic.description).not.toBe('')
      expect(within(section).getByText(topic.description)).toBeInTheDocument()
    }
  })

  it('STUDY-02 the study section sits between projetos and stack', () => {
    const { container } = renderApp('/')
    const ids = [...container.querySelectorAll('section[id]')].map((s) => s.id)

    expect(ids.indexOf('estudos')).toBe(ids.indexOf('projetos') + 1)
    expect(ids.indexOf('stack')).toBe(ids.indexOf('estudos') + 1)
  })

  it('STUDY-03 lists the four AI topics', () => {
    renderApp('/')
    const section = document.getElementById('estudos')!
    const names = within(section)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)

    expect(names).toEqual([
      'LLMs e engenharia de prompt',
      'RAG e embeddings',
      'Agentes, tool use e MCP',
      'Avaliação de sistemas com LLM (evals)',
    ])
  })

  it('STACK-01 the stack section groups technologies under each category name', () => {
    renderApp('/')
    const section = document.getElementById('stack')!
    const groups = getStackGroups()

    expect(groups.length).toBeGreaterThan(1)
    for (const group of groups) {
      const term = within(section).getByText(group.category, { selector: 'dt' })
      const items = term.nextElementSibling as HTMLElement
      expect(items.tagName).toBe('DD')
      expect(within(items).getAllByRole('listitem').map((li) => li.textContent)).toEqual(group.items)
    }
  })
})

describe('page structure and navigation', () => {
  it('PAGE-01 renders the sections in order: inicio, sobre, experiencia, projetos, estudos, stack, contato', () => {
    const { container } = renderApp('/')
    const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id)

    expect(ids).toEqual(['inicio', 'sobre', 'experiencia', 'projetos', 'estudos', 'stack', 'contato'])
  })

  it('PAGE-02 each header menu item points at the section with that id', () => {
    renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Principal' })
    const hrefs = within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))

    expect(hrefs).toEqual(['#sobre', '#experiencia', '#projetos', '#estudos', '#stack', '#contato'])
    for (const href of hrefs) {
      expect(document.querySelector(`section${href ?? ""}`), href ?? "").not.toBeNull()
    }
  })

  it('PAGE-02 arriving with a hash scrolls that section into view', () => {
    const scrolled: Element[] = []
    const original = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this)
    }
    try {
      renderApp('/#projetos')
      expect(scrolled.map((el) => el.id)).toEqual(['projetos'])
    } finally {
      Element.prototype.scrollIntoView = original
    }
  })

  it('PAGE-03 the /projects redirect lands scrolled on the projetos section', () => {
    const scrolled: string[] = []
    const original = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this.id)
    }
    try {
      renderApp('/projects')
      expect(scrolled).toContain('projetos')
    } finally {
      Element.prototype.scrollIntoView = original
    }
  })

  it('NAV-02 the header shows the section links and the "Fale comigo" button', () => {
    renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Principal' })

    expect(within(nav).getAllByRole('link').map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Sobre', '#sobre'],
      ['Experiência', '#experiencia'],
      ['Projetos', '#projetos'],
      ['Estudos', '#estudos'],
      ['Stack', '#stack'],
      ['Fale comigo', '#contato'],
    ])
    expect(within(nav).getByRole('link', { name: 'Fale comigo' })).toHaveClass('bg-primary')
  })

  it('NAV-03 up to 900px the items hide behind "Abrir menu"', () => {
    renderApp('/')

    // Width is handled by CSS: the `wide` breakpoint starts at 901px.
    expect(screen.getByRole('navigation', { name: 'Principal' })).toHaveClass('hidden', 'wide:flex')
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    expect(toggle).toHaveClass('wide:hidden')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: 'Menu móvel' })).not.toBeInTheDocument()
  })

  it('NAV-04 "Abrir menu" shows every item and focuses the first one', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const menu = screen.getByRole('navigation', { name: 'Menu móvel' })
    expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true')
    expect(within(menu).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Sobre', 'Experiência', 'Projetos', 'Estudos', 'Stack', 'Fale comigo',
    ])
    expect(within(menu).getByRole('link', { name: 'Sobre' })).toHaveFocus()
  })

  it('NAV-05 Esc closes the menu and gives the focus back to the button', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('navigation', { name: 'Menu móvel' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveFocus()
  })

  it('NAV-06 using an item closes the menu', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const menu = screen.getByRole('navigation', { name: 'Menu móvel' })
    await user.click(within(menu).getByRole('link', { name: 'Projetos' }))
    expect(screen.queryByRole('navigation', { name: 'Menu móvel' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('NAV-07 marks the link of the section on the reading line, and only that one', () => {
    renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Principal' })
    const current = () => nav.querySelector('[aria-current="true"]')?.textContent
    const section = (id: string) => document.getElementById(id)!

    expect(current()).toBeUndefined()
    act(() => intersect(section('sobre'), true))
    expect(current()).toBe('Sobre')
    act(() => intersect(section('experiencia'), true))
    act(() => intersect(section('sobre'), false))
    expect(current()).toBe('Experiência')
    expect(nav.querySelectorAll('[aria-current]')).toHaveLength(1)
    act(() => intersect(section('experiencia'), false))
    expect(current()).toBeUndefined()
  })

  it('NAV-08 the reading line scales from 0 to 1 with the scroll', () => {
    const root = document.documentElement
    Object.defineProperty(root, 'scrollHeight', { configurable: true, value: window.innerHeight + 1000 })
    const scrollTo = (y: number) => {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: y })
      window.dispatchEvent(new Event('scroll'))
      return screen.getByTestId('reading-progress').style.transform
    }
    try {
      renderApp('/')
      expect(scrollTo(0)).toBe('scaleX(0)')
      expect(scrollTo(250)).toBe('scaleX(0.25)')
      expect(scrollTo(1000)).toBe('scaleX(1)')
      expect(scrollTo(1200)).toBe('scaleX(1)')
    } finally {
      Reflect.deleteProperty(root, 'scrollHeight')
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    }
  })
})
