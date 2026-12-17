import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const root = path.resolve(__dirname, '..')
const read = (file: string) => readFileSync(path.join(root, file), 'utf8')

describe('repository invariants', () => {
  it('DS-01 the html element always carries the dark class', () => {
    expect(read('index.html')).toContain('<html lang="pt-BR" class="dark">')
  })
})
