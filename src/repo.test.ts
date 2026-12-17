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

/** Body of a "## heading"; headings inside a fenced code block do not end it. */
function sectionBody(markdown: string, heading: string): string {
  const body: string[] = []
  let inside = false
  let fenced = false
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    if (!fenced && line.startsWith('## ')) {
      if (inside) break
      inside = line === `## ${heading}`
      continue
    }
    if (inside) body.push(line)
  }
  return body.join('\n').trim()
}

describe('readme', () => {
  it('REPO-02 README.md explains the project, how to run it and how to change the accent', () => {
    const readme = read('README.md')

    for (const heading of ['Sobre', 'Tecnologias', 'Como rodar', 'Design system']) {
      expect(sectionBody(readme, heading), heading).not.toBe('')
    }
    for (const command of ['nvm use', 'npm install', 'npm run dev', 'npm test']) {
      expect(sectionBody(readme, 'Como rodar'), command).toContain(command)
    }
    expect(sectionBody(readme, 'Design system')).toContain('--brand')
    expect(readme).not.toContain('React + TypeScript + Vite')
  })

  it('REPO-03 LICENSE is the MIT license in the name of Marcos Paulo', () => {
    const license = read('LICENSE')

    expect(license).toMatch(/^MIT License\n/)
    expect(license).toMatch(/Copyright \(c\) 2026 Marcos Paulo/)
    expect(license).toContain('Permission is hereby granted, free of charge')
    expect(license).toContain('THE SOFTWARE IS PROVIDED "AS IS"')
  })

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

describe('github guide', () => {
  const doc = () => read('docs/github.md')
  const pinned = () =>
    [...sectionBody(doc(), 'Repositórios fixados').matchAll(/^\d+\. \*\*([\w-]+)\*\*/gm)].map((m) => m[1])

  it('DOC-02 has the profile README ready to paste, aimed at AI Engineer', () => {
    const profile = sectionBody(doc(), 'README do perfil')

    expect(profile).toContain('AI Engineer')
    expect(profile).toContain('.NET')
    expect(profile).toContain('https://www.linkedin.com/in/marcospaul0/')
    expect(profile).toContain('mailto:marcosphip7@gmail.com')
  })

  it('DOC-02 pins up to 6 repositories, each with a description and 3 to 6 topics', () => {
    const rows = [
      ...sectionBody(doc(), 'Descrição e tópicos').matchAll(/^\| `([\w-]+)` \| ([^|]+) \| ([^|]+) \|$/gm),
    ]

    expect(pinned().length).toBeGreaterThan(0)
    expect(pinned().length).toBeLessThanOrEqual(6)
    expect(rows.map((row) => row[1])).toEqual(pinned())
    for (const [, name, description, topics] of rows) {
      expect(description.trim(), name).not.toBe('')
      expect(description.trim().length, name).toBeLessThanOrEqual(350) // GitHub limit
      const list = [...topics.matchAll(/`([a-z0-9-]+)`/g)]
      expect(list.length, name).toBeGreaterThanOrEqual(3)
      expect(list.length, name).toBeLessThanOrEqual(6)
    }
  })

  it('DOC-02 says what to archive or hide and holds no phone number', () => {
    expect(sectionBody(doc(), 'Arquivar ou ocultar')).toMatch(/`heat-node`/)
    expect(doc()).not.toMatch(phonePattern)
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
