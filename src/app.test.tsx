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
    expect(caption).toHaveTextContent(/^Full stack · IA$/)
  })

  it('PAGE-04 renders none of the old template placeholder texts', () => {
    const { container } = renderApp('/')
    const text = container.textContent ?? ''

    expect(text).not.toContain('Olá, eu sou desenvolvedor.')
    expect(text).not.toMatch(/©\s*\d{4}\s*Portfólio/)
  })
})

describe('placeholders', () => {
  it('PROJ-12 the page shows none of the provisional texts of the design', () => {
    const { container } = renderApp('/')

    expect(container.textContent).not.toMatch(/[[\]]/)
    expect(container.textContent).not.toContain('Seu retrato')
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
    const { statement, topics } = getProfile().about
    const paragraphs = [statement, ...topics.map((topic) => topic.text)]

    expect(paragraphs.length).toBeGreaterThanOrEqual(1)
    expect(paragraphs.length).toBeLessThanOrEqual(3)
    for (const paragraph of paragraphs) {
      expect(within(about).getByText(paragraph)).toBeInTheDocument()
    }
  })

  it('ABOUT-04 the about section shows the statement, then the two titled texts, and no languages', () => {
    renderApp('/')
    const about = document.getElementById('sobre')!

    expect([...about.querySelectorAll('p')].map((p) => p.textContent).slice(1)).toEqual([
      'Engenheiro de software com quase 5 anos de experiência, hoje na HVEX, desenvolvendo sistemas para o setor de energia de ponta a ponta.',
      'No backend trabalho com .NET (C#) e Node.js usando Clean Architecture e DDD; no frontend, React e Next.js. Sou formado em Sistemas de Informação pela UNIFEI.',
      'Estou migrando para AI Engineering: aplico Spec-Driven Development e harness engineering para agentes, e estudo LLMs, RAG e agentes.',
    ])
    expect(
      within(about)
        .getAllByRole('heading', { level: 3 })
        .map((h) => [h.textContent, h.nextElementSibling?.textContent?.split(' ', 3).join(' ')]),
    ).toEqual([
      ['O que eu trago', 'No backend trabalho'],
      ['Para onde vou', 'Estou migrando para'],
    ])
    expect(about).not.toHaveTextContent(/idiomas|português|inglês/i)
  })
})

describe('experience', () => {
  it('EXP-04 shows the period, the role, HVEX and the four labelled boxes', () => {
    renderApp('/')
    const section = document.getElementById('experiencia')!

    expect(within(section).getByText('jan 2022 — atual')).toHaveClass('uppercase')
    expect(
      within(section).getByRole('heading', { level: 3, name: 'Analista Desenvolvedor Pleno · HVEX' }),
    ).toBeInTheDocument()
    expect(
      within(section).getByText('Desenvolvimento de ponta a ponta de sistemas para o setor de energia.'),
    ).toBeInTheDocument()
    expect(
      within(section)
        .getAllByRole('heading', { level: 4 })
        .map((h) => [h.textContent, h.nextElementSibling?.textContent]),
    ).toEqual([
      ['APIs', 'REST em .NET e Node.js com Clean Architecture, DDD e testes.'],
      ['Dados', 'PostgreSQL, RabbitMQ e Redis.'],
      ['Front e entrega', 'React e Next.js, Docker e GitHub Actions.'],
      ['IA', 'IA aplicada ao fluxo de desenvolvimento.'],
    ])
  })

  it('EDU-02 shows the degree, the university and the years', () => {
    renderApp('/')
    const section = document.getElementById('experiencia')!
    const degree = within(section).getByRole('heading', { level: 3, name: 'Sistemas de Informação' })

    expect(degree.nextElementSibling).toHaveTextContent('Universidade Federal de Itajubá')
    expect(degree.closest('li')).toHaveTextContent('2020 — 2025')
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

  it('STUDY-04 numbers the topics and shows the redesign descriptions', () => {
    renderApp('/')
    const section = document.getElementById('estudos')!
    const cards = within(section).getAllByRole('listitem')

    expect(cards.map((li) => [li.firstElementChild?.textContent, li.lastElementChild?.textContent])).toEqual([
      ['01', 'Como os modelos funcionam e como escrever prompts confiáveis.'],
      ['02', 'Busca semântica e recuperação de contexto para respostas fundamentadas.'],
      ['03', 'Agentes que usam ferramentas e se conectam a sistemas via MCP.'],
      ['04', 'Medir qualidade e regressões de aplicações com LLM.'],
    ])
  })

  it('STUDY-05 each topic card is revealed once, when it enters the screen', () => {
    renderApp('/')
    const cards = within(document.getElementById('estudos')!).getAllByRole('listitem')
    const revealed = () => cards.map((card) => card.hasAttribute('data-in-view'))

    expect(revealed()).toEqual([false, false, false, false])
    act(() => intersect(cards[0], true))
    expect(revealed()).toEqual([true, false, false, false])
    act(() => intersect(cards[0], false))
    act(() => cards.slice(1).forEach((card) => intersect(card, true)))
    expect(revealed()).toEqual([true, true, true, true])
  })

  it('STACK-02 the stack section shows each category as h3 followed by its items', () => {
    renderApp('/')
    const section = document.getElementById('stack')!
    const groups = getStackGroups()

    expect(groups.length).toBeGreaterThan(1)
    expect(
      within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
    ).toEqual(groups.map((group) => group.category))
    for (const group of groups) {
      const items = within(section).getByRole('heading', { level: 3, name: group.category })
        .nextElementSibling as HTMLElement
      expect(items.tagName).toBe('UL')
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

  it('PAGE-02 clicking an in-page link smoothly scrolls to the section, even twice in a row', async () => {
    const scrolled: [string, ScrollIntoViewOptions | boolean | undefined][] = []
    const original = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function (this: Element, options) {
      scrolled.push([this.id, options])
    }
    try {
      const { router } = renderApp('/')
      const user = userEvent.setup()
      const hero = document.getElementById('inicio')!
      const footer = screen.getByRole('contentinfo')

      await user.click(within(hero).getByRole('link', { name: 'Ver projetos' }))
      expect(router.state.location.hash).toBe('#projetos')
      await user.click(within(footer).getByRole('link', { name: /Voltar ao topo/ }))
      await user.click(within(footer).getByRole('link', { name: /Voltar ao topo/ }))

      expect(scrolled).toEqual([
        ['projetos', { behavior: 'smooth' }],
        ['inicio', { behavior: 'smooth' }],
        ['inicio', { behavior: 'smooth' }],
      ])
    } finally {
      Element.prototype.scrollIntoView = original
    }
  })

  it('PAGE-02 a mobile menu link closes the menu and then scrolls to the section', async () => {
    const scrolled: { id: string; menuOpen: boolean }[] = []
    const original = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push({ id: this.id, menuOpen: document.getElementById('menu-mobile') !== null })
    }
    try {
      renderApp('/')
      const user = userEvent.setup()
      await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
      const menu = screen.getByRole('navigation', { name: 'Menu móvel' })

      await user.click(within(menu).getByRole('link', { name: 'Sobre' }))

      expect(scrolled).toEqual([{ id: 'sobre', menuOpen: false }])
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
