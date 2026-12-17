import { describe, expect, it } from 'vitest'

import type { Experience } from '@/types/profile'

import { getExperiences, sortByStartDesc } from './profile'

const job = (company: string, start: string, end?: string): Experience => ({
  company,
  role: 'Dev',
  location: 'Itajubá, MG',
  start,
  end,
  summary: '',
  achievements: [{ label: 'x', text: 'x' }],
})

describe('experiences', () => {
  it('EXP-01 orders experiences from the most recent to the oldest', () => {
    const sorted = sortByStartDesc([
      job('A', '2019-03', '2020-12'),
      job('C', '2022-01'),
      job('B', '2021-01', '2021-12'),
    ])

    expect(sorted.map((e) => e.company)).toEqual(['C', 'B', 'A'])
  })

  it('EXP-01 every experience has company, role, start and 1 to 4 achievements', () => {
    for (const experience of getExperiences()) {
      expect(experience.company).not.toBe('')
      expect(experience.role).not.toBe('')
      expect(experience.start).toMatch(/^\d{4}-\d{2}$/)
      expect(experience.achievements.length).toBeGreaterThanOrEqual(1)
      expect(experience.achievements.length).toBeLessThanOrEqual(4)
    }
  })
})
