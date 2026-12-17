import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { getProjects } from '@/services/projects'
import type { Project } from '@/types/project'

import { ProjectsSection } from './projects-section'

const sample: Project = {
  id: 'demo',
  title: 'Demo',
  slug: 'demo',
  illustration: 'dashboard',
  problem: 'O problema.',
  solution: 'A solução.',
  result: 'O resultado.',
  tags: ['React', 'Node.js'],
  repositoryUrl: 'https://github.com/MarcosPaul0/demo',
  liveUrl: 'https://demo.example.com',
}

const cards = () => [...screen.getByRole('list', { name: 'Projetos' }).children] as HTMLElement[]
const titles = () => cards().map((card) => within(card).getByRole('heading', { level: 3 }).textContent)
const story = (card: HTMLElement) =>
  within(card)
    .getAllByRole('term')
    .map((dt) => [dt.textContent, dt.nextElementSibling?.textContent])

describe('ProjectsSection', () => {
  it('PROJ-05 shows problem, solution, result and tags of the featured project', () => {
    render(<ProjectsSection projects={[sample]} />)
    const [card] = cards()

    expect(within(card).getByRole('heading', { level: 3, name: 'Demo' })).toBeInTheDocument()
    expect(story(card)).toEqual([
      ['Problema', 'O problema.'],
      ['Solução', 'A solução.'],
      ['Resultado', 'O resultado.'],
    ])
    expect(within(card).getByText('React')).toBeInTheDocument()
    expect(within(card).getByText('Node.js')).toBeInTheDocument()
  })

  it('PROJ-05 every project has the three blocks filled in', () => {
    for (const project of getProjects()) {
      for (const text of [project.problem, project.solution, project.result]) {
        expect(text.trim(), project.title).not.toBe('')
      }
    }
  })

  it('PROJ-10 links "Código" and "Ver online" to the project URLs when present', () => {
    render(<ProjectsSection projects={[sample]} />)

    expect(screen.getByRole('link', { name: 'Código' })).toHaveAttribute('href', sample.repositoryUrl)
    expect(screen.getByRole('link', { name: 'Ver online' })).toHaveAttribute('href', sample.liveUrl)
    expect(screen.queryByRole('button', { name: 'Ver online' })).not.toBeInTheDocument()
  })

  it('PROJ-10 shows no "Código" when the project has no repository', () => {
    render(<ProjectsSection projects={[{ ...sample, repositoryUrl: undefined }]} />)

    expect(screen.queryByRole('link', { name: 'Código' })).not.toBeInTheDocument()
  })

  it('PROJ-11 without a deploy, "Ver online" is focusable, explains why and does nothing', async () => {
    const user = userEvent.setup()
    render(<ProjectsSection projects={[{ ...sample, liveUrl: undefined }]} />)
    const button = screen.getByRole('button', { name: 'Ver online' })
    const before = document.body.innerHTML

    expect(button).toHaveAttribute('aria-disabled', 'true')
    expect(button).not.toBeDisabled()
    expect(button).toHaveAccessibleDescription('Sem deploy por enquanto')
    await user.click(button)
    expect(button).toHaveFocus()
    expect(document.body.innerHTML).toBe(before)
  })

  it('PROJ-03 shows "Projetos em breve." when the list is empty', () => {
    render(<ProjectsSection projects={[]} />)

    expect(screen.getByText('Projetos em breve.')).toBeInTheDocument()
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('PROJ-08 opens with UniDash featured, then BriefMe and Fórmula Mágica B3 as smaller cards', () => {
    render(<ProjectsSection />)
    const [first, ...others] = cards()

    expect(titles()).toEqual(['UniDash', 'BriefMe', 'Fórmula Mágica B3'])
    expect(within(first).getByText('Em destaque')).toBeInTheDocument()
    expect(within(first).getByText('01 / 03')).toBeInTheDocument()
    expect(others.map((card) => within(card).getByText(/^\d\d \/ \d\d$/).textContent)).toEqual([
      '02 / 03',
      '03 / 03',
    ])
    for (const card of others) {
      expect(within(card).queryByText('Em destaque')).not.toBeInTheDocument()
      expect(within(card).queryByRole('term')).not.toBeInTheDocument()
    }
    expect(within(first).getByRole('link', { name: 'Código' })).toHaveAttribute(
      'href',
      'https://github.com/MarcosPaul0/unidash',
    )
  })

  it('PROJ-09 "Ver BriefMe em destaque" features it, focuses its title and announces it', async () => {
    const user = userEvent.setup()
    render(<ProjectsSection />)

    await user.click(screen.getByRole('button', { name: 'Ver BriefMe em destaque' }))
    const [first] = cards()
    const briefMe = getProjects()[1]

    expect(titles()).toEqual(['BriefMe', 'UniDash', 'Fórmula Mágica B3'])
    expect(within(first).getByText('02 / 03')).toBeInTheDocument()
    expect(story(first)).toEqual([
      ['Problema', briefMe.problem],
      ['Solução', briefMe.solution],
      ['Resultado', briefMe.result],
    ])
    expect(within(first).getByRole('heading', { level: 3, name: 'BriefMe' })).toHaveFocus()
    expect(screen.getByText('BriefMe em destaque')).toHaveAttribute('aria-live', 'polite')
  })

  it('PROJ-13 "Ver Fórmula Mágica B3 em destaque" keeps the others in their original order', async () => {
    const user = userEvent.setup()
    render(<ProjectsSection />)

    await user.click(screen.getByRole('button', { name: 'Ver BriefMe em destaque' }))
    await user.click(screen.getByRole('button', { name: 'Ver Fórmula Mágica B3 em destaque' }))
    expect(titles()).toEqual(['Fórmula Mágica B3', 'UniDash', 'BriefMe'])
    expect(screen.getByText('Fórmula Mágica B3 em destaque')).toHaveAttribute('aria-live', 'polite')
  })

  it('PROJ-07 ends with the link to every repository on GitHub', () => {
    const { container } = render(<ProjectsSection />)
    const link = screen.getByRole('link', { name: 'Ver todos os projetos no GitHub' })

    expect(link).toHaveAttribute('href', 'https://github.com/MarcosPaul0?tab=repositories')
    expect(container.querySelector('section')!.lastElementChild).toBe(link)
  })
})
