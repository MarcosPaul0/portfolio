import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { phonePattern } from '@/test/private-data'

const root = path.resolve(__dirname, '..')
const read = (file: string) => readFileSync(path.join(root, file), 'utf8')

describe('repository invariants', () => {
  it('DS-01 the html element always carries the dark class', () => {
    expect(read('index.html')).toContain('<html lang="pt-BR" class="dark">')
  })
})

function sectionBody(markdown: string, heading: string): string {
  const start = markdown.indexOf(`## ${heading}\n`)
  if (start === -1) return ''
  const rest = markdown.slice(start + heading.length + 4)
  const next = rest.search(/^## /m)
  return (next === -1 ? rest : rest.slice(0, next)).trim()
}

describe('readme', () => {
  it('MEDIA-07 README.md says which file to replace for each project video', () => {
    const section = sectionBody(read('README.md'), 'Vídeos dos projetos')
    const files = [...section.matchAll(/`(src\/assets\/previews\/[\w-]+\.webm)`/g)].map((m) => m[1])

    expect(files).toEqual([
      'src/assets/previews/unidash.webm',
      'src/assets/previews/brief-me.webm',
      'src/assets/previews/magic-formula.webm',
    ])
    for (const file of files) expect(existsSync(path.join(root, file)), file).toBe(true)
  })
})

describe('linkedin copy', () => {
  it('DOC-01 docs/linkedin.md has a title and an about text rewritten for AI Engineer', () => {
    const doc = read('docs/linkedin.md')
    const title = sectionBody(doc, 'Título')
    const about = sectionBody(doc, 'Sobre')

    expect(title).toContain('AI Engineer')
    expect(title.length).toBeLessThanOrEqual(220) // LinkedIn headline limit
    expect(about.length).toBeGreaterThan(200)
    for (const fact of ['HVEX', '.NET', 'Node.js', 'React', 'Universidade Federal de Itajubá']) {
      expect(about, fact).toContain(fact)
    }
    expect(doc).not.toMatch(phonePattern)
  })
})

describe('personal data', () => {
  it('REPO-01 Profile.pdf is git-ignored and in no commit', () => {
    const ignored = read('.gitignore').split('\n').map((line) => line.trim())
    expect(ignored).toContain('Profile.pdf')

    const git = (args: string) => execSync(`git ${args}`, { cwd: root, encoding: 'utf8' }).trim()
    expect(git('log --all --format=%H -- Profile.pdf')).toBe('')
    expect(git('ls-files -- Profile.pdf')).toBe('')
  })
})
