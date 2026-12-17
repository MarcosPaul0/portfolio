import type { Project } from '@/types/project'

const github = (repository: string) => `https://github.com/MarcosPaul0/${repository}`

const projects: Project[] = [
  {
    id: 'unidash',
    title: 'UniDash',
    description:
      'Sistema web de apoio à gestão acadêmica de cursos de graduação em instituições públicas. Consolida dados acadêmicos em dashboards interativos com indicadores institucionais e de desempenho dos cursos, para apoiar decisões estratégicas.',
    tags: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Recharts', 'Docker'],
    featured: true,
    repositoryUrl: github('unidash'),
  },
  {
    id: 'brief-me',
    title: 'BriefMe',
    description:
      'Plataforma para o fluxo de briefings de design: solicitação, fila, produção, entrega e aceite, com papéis fixos e concorrência otimista na disputa por um briefing.',
    tags: ['.NET 10', 'Blazor Server', 'Clean Architecture', 'PostgreSQL', 'MinIO'],
    repositoryUrl: github('brief-me'),
  },
  {
    id: 'magic-formula',
    title: 'Fórmula Mágica B3',
    description:
      'Aplica a metodologia de "A Fórmula Mágica" (Joel Greenblatt) às empresas da B3: importa dados públicos da CVM, B3 e Banco Central, ordena as empresas e recomenda uma carteira.',
    tags: ['TypeScript', 'Node.js', 'Python', 'SQLite', 'Turborepo'],
    repositoryUrl: github('magic-formula'),
  },
  {
    id: 'autoria-store',
    title: 'Autoria Store',
    description: 'Monorepo de uma loja online, com front-end em TanStack Start e API em ASP.NET Core.',
    tags: ['TanStack Start', 'React', 'ASP.NET Core', 'PostgreSQL', 'MinIO'],
    repositoryUrl: github('autoria-store'),
  },
]

/** Featured projects first, then the rest in data order. */
export function orderProjects(items: Project[]): Project[] {
  return [...items.filter((p) => p.featured), ...items.filter((p) => !p.featured)]
}

export function getProjects(): Project[] {
  return orderProjects(projects)
}
