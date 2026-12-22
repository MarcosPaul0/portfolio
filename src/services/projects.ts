// Mock previews: see "Vídeos dos projetos" in README.md to replace them.
import briefMePreview from '@/assets/previews/brief-me.webm'
import magicFormulaPreview from '@/assets/previews/magic-formula.webm'
import unidashPreview from '@/assets/previews/unidash.webm'
import type { Project } from '@/types/project'

const github = (repository: string) => `https://github.com/MarcosPaul0/${repository}`

export const allRepositoriesUrl = 'https://github.com/MarcosPaul0?tab=repositories'

const projects: Project[] = [
  {
    id: 'unidash',
    title: 'UniDash',
    slug: 'unidash',
    illustration: 'dashboard',
    problem:
      'Gestores de cursos de graduação em instituições públicas precisam acompanhar indicadores acadêmicos sem uma visão consolidada.',
    solution:
      'Sistema web de apoio à gestão acadêmica, com dashboards de indicadores. API em NestJS e Prisma sobre PostgreSQL, gráficos com Recharts, tudo em Docker.',
    result:
      'Reúne os dados dos cursos em dashboards interativos, com indicadores institucionais e de desempenho.',
    tags: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Recharts', 'Docker'],
    featured: true,
    previewVideo: unidashPreview,
    repositoryUrl: github('unidash'),
  },
  {
    id: 'brief-me',
    title: 'BriefMe',
    slug: 'briefme',
    illustration: 'board',
    problem:
      'Pedidos de design se perdem entre solicitação e entrega, e edições simultâneas geram conflito.',
    solution:
      'Fluxo de briefings — solicitação, fila, produção, entrega e aceite — com papéis e concorrência otimista.',
    result:
      'Fluxo completo, do rascunho ao aceite, com três papéis. Se dois designers disputam um briefing, só o primeiro fica com ele.',
    tags: ['.NET 10', 'Blazor Server', 'Clean Architecture', 'PostgreSQL', 'MinIO'],
    previewVideo: briefMePreview,
    repositoryUrl: github('brief-me'),
  },
  {
    id: 'magic-formula',
    title: 'Fórmula Mágica B3',
    slug: 'formula-magica-b3',
    illustration: 'ranking',
    problem:
      'Aplicar “A Fórmula Mágica” (Joel Greenblatt) à B3 exige reunir dados espalhados em várias fontes públicas.',
    solution:
      'Coleta dados públicos da CVM, B3 e Banco Central, ranqueia as empresas e recomenda uma carteira.',
    result:
      'Da importação dos dados à carteira recomendada em lotes, com calendário de revisões.',
    tags: ['TypeScript', 'Node.js', 'Python', 'SQLite', 'Turborepo'],
    previewVideo: magicFormulaPreview,
    repositoryUrl: github('magic-formula'),
  },
]

/** Featured projects first, then the rest in data order. */
export function orderProjects(items: Project[]): Project[] {
  return [...items.filter((p) => p.featured), ...items.filter((p) => !p.featured)]
}

export function getProjects(): Project[] {
  return orderProjects(projects)
}

export type NumberedProject = Project & {
  /** "01 / 03": the position in the list, which does not change with the highlight */
  position: string
}

/** The chosen project first, then the others in their original order. */
export function highlightProject(items: Project[], id: string | undefined): NumberedProject[] {
  const pad = (value: number) => String(value).padStart(2, '0')
  const numbered = items.map((project, index) => ({
    ...project,
    position: `${pad(index + 1)} / ${pad(items.length)}`,
  }))
  return [...numbered.filter((p) => p.id === id), ...numbered.filter((p) => p.id !== id)]
}
