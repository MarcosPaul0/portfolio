import { describe, expect, it } from 'vitest'

import { formatPeriod } from './format-period'

describe('formatPeriod', () => {
  it('EXP-01 formats a closed period as "MMM AAAA — MMM AAAA"', () => {
    expect(formatPeriod('2019-03', '2021-12')).toBe('mar 2019 — dez 2021')
    expect(formatPeriod('2020-05', '2020-08')).toBe('mai 2020 — ago 2020')
  })

  it('EXP-04 shows "atual" when the experience has no end date', () => {
    expect(formatPeriod('2022-01')).toBe('jan 2022 — atual')
  })

  it('EXP-01 rejects a date outside YYYY-MM', () => {
    expect(() => formatPeriod('2022-13')).toThrow('expected YYYY-MM')
    expect(() => formatPeriod('jan 2022')).toThrow('expected YYYY-MM')
  })
})
