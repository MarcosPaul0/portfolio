import { describe, expect, it } from 'vitest'

import type { Project } from '@/types/project'

import { getProjects, highlightProject, orderProjects } from './projects'

const project = (id: string, featured = false): Project => ({
  id,
  title: id,
  slug: id,
  illustration: 'dashboard',
  problem: '',
  solution: '',
  result: '',
  tags: [],
  featured,
})

describe('projects', () => {
  it('PROJ-08 puts featured projects first and keeps the rest in order', () => {
    const ordered = orderProjects([project('a'), project('b'), project('f', true), project('c')])

    expect(ordered.map((p) => p.id)).toEqual(['f', 'a', 'b', 'c'])
  })

  it('PROJ-08 lists UniDash (featured), BriefMe and Fórmula Mágica B3 with their repositories', () => {
    const projects = getProjects()

    expect(projects.map((p) => p.title)).toEqual(['UniDash', 'BriefMe', 'Fórmula Mágica B3'])
    expect(projects.filter((p) => p.featured).map((p) => p.title)).toEqual(['UniDash'])
    expect(projects.map((p) => p.repositoryUrl)).toEqual([
      'https://github.com/MarcosPaul0/unidash',
      'https://github.com/MarcosPaul0/brief-me',
      'https://github.com/MarcosPaul0/magic-formula',
    ])
  })

  it('PROJ-05 states only results taken from each README, with no number', () => {
    // Written from the READMEs read on 2026-12-17; a new text needs a source (N1).
    expect(getProjects().map((p) => p.result)).toEqual([
      'Reúne os dados dos cursos em dashboards interativos, com indicadores institucionais e de desempenho.',
      'Fluxo completo, do rascunho ao aceite, com três papéis. Se dois designers disputam um briefing, só o primeiro fica com ele.',
      'Da importação dos dados à carteira recomendada em lotes, com calendário de revisões.',
    ])
    for (const { result } of getProjects()) expect(result).not.toMatch(/\d/)
  })

  it('PROJ-13 moves the chosen project to the front and keeps the others and the numbers in place', () => {
    const list = [project('a'), project('b'), project('c')]

    expect(highlightProject(list, 'c').map((p) => [p.id, p.position])).toEqual([
      ['c', '03 / 03'],
      ['a', '01 / 03'],
      ['b', '02 / 03'],
    ])
  })
})
