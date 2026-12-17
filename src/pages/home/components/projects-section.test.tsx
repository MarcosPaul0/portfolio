import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Project } from '@/types/project'

import { ProjectsSection } from './projects-section'

const sample: Project = {
  id: 'demo',
  title: 'Demo',
  description: 'Uma descrição do projeto.',
  tags: ['React', 'Node.js'],
  repositoryUrl: 'https://github.com/MarcosPaul0/demo',
  liveUrl: 'https://demo.example.com',
}

describe('ProjectsSection', () => {
  it('PROJ-01 shows each project with title, description and tags', () => {
    render(<ProjectsSection projects={[sample]} />)
    const card = screen.getByRole('listitem')

    expect(within(card).getByText('Demo')).toBeInTheDocument()
    expect(within(card).getByText('Uma descrição do projeto.')).toBeInTheDocument()
    expect(within(card).getByText('React')).toBeInTheDocument()
    expect(within(card).getByText('Node.js')).toBeInTheDocument()
  })

  it('PROJ-02 links "Código" and "Ver online" to the project URLs when present', () => {
    render(<ProjectsSection projects={[sample]} />)

    expect(screen.getByRole('link', { name: 'Código' })).toHaveAttribute('href', sample.repositoryUrl)
    expect(screen.getByRole('link', { name: 'Ver online' })).toHaveAttribute('href', sample.liveUrl)
  })

  it('PROJ-02 shows no link when the project has no URL', () => {
    render(
      <ProjectsSection
        projects={[{ ...sample, repositoryUrl: undefined, liveUrl: undefined }]}
      />,
    )

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('PROJ-03 shows "Projetos em breve." when the list is empty', () => {
    render(<ProjectsSection projects={[]} />)

    expect(screen.getByText('Projetos em breve.')).toBeInTheDocument()
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('PROJ-04 shows UniDash first with the "Destaque" label and a "Código" link per project', () => {
    render(<ProjectsSection />)
    const items = screen.getAllByRole('listitem').filter((li) => li.parentElement?.tagName === 'UL' && li.querySelector('[data-slot="card"]'))

    expect(items.map((li) => within(li).getByText(/^(UniDash|BriefMe|Fórmula Mágica B3|Autoria Store)$/).textContent)).toEqual([
      'UniDash',
      'BriefMe',
      'Fórmula Mágica B3',
      'Autoria Store',
    ])
    expect(within(items[0]).getByText('Destaque')).toBeInTheDocument()
    for (const item of items.slice(1)) {
      expect(within(item).queryByText('Destaque')).not.toBeInTheDocument()
    }
    expect(
      screen.getAllByRole('link', { name: 'Código' }).map((a) => a.getAttribute('href')),
    ).toEqual([
      'https://github.com/MarcosPaul0/unidash',
      'https://github.com/MarcosPaul0/brief-me',
      'https://github.com/MarcosPaul0/magic-formula',
      'https://github.com/MarcosPaul0/autoria-store',
    ])
  })
})
