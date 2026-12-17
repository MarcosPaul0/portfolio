import { describe, expect, it } from 'vitest'

import type { Project } from '@/types/project'

import { getProjects, orderProjects } from './projects'

const project = (id: string, featured = false): Project => ({
  id,
  title: id,
  description: '',
  tags: [],
  featured,
})

describe('projects', () => {
  it('PROJ-04 puts featured projects first and keeps the rest in order', () => {
    const ordered = orderProjects([project('a'), project('b'), project('f', true), project('c')])

    expect(ordered.map((p) => p.id)).toEqual(['f', 'a', 'b', 'c'])
  })

  it('PROJ-04 lists UniDash (featured), BriefMe, Fórmula Mágica B3 and Autoria Store with their repositories', () => {
    const projects = getProjects()

    expect(projects.map((p) => p.title)).toEqual([
      'UniDash',
      'BriefMe',
      'Fórmula Mágica B3',
      'Autoria Store',
    ])
    expect(projects.filter((p) => p.featured).map((p) => p.title)).toEqual(['UniDash'])
    expect(projects.map((p) => p.repositoryUrl)).toEqual([
      'https://github.com/MarcosPaul0/unidash',
      'https://github.com/MarcosPaul0/brief-me',
      'https://github.com/MarcosPaul0/magic-formula',
      'https://github.com/MarcosPaul0/autoria-store',
    ])
  })
})
