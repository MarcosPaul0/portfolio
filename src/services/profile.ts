import type {
  ContactLink,
  Education,
  Experience,
  NavItem,
  Profile,
  StackGroup,
  StudyTopic,
} from '@/types/profile'

const profile: Profile = {
  name: 'Marcos Paulo',
  headline: 'Engenheiro de software full stack · .NET, Node.js e React ·',
  goal: 'rumo a AI Engineer',
  status: 'Em transição para AI Engineer',
  facts: [
    { label: 'Experiência', value: 'Quase 5 anos' },
    { label: 'Hoje', value: 'HVEX · setor de energia' },
    { label: 'Base', value: 'Itajubá, MG' },
  ],
  location: 'Itajubá, MG',
  photoAlt: 'Foto de Marcos Paulo',
  photoTagline: 'Full stack · IA',
  about: {
    statement:
      'Engenheiro de software com quase 5 anos de experiência, hoje na HVEX, desenvolvendo sistemas para o setor de energia de ponta a ponta.',
    topics: [
      {
        title: 'O que eu trago',
        text: 'No backend trabalho com .NET (C#) e Node.js usando Clean Architecture e DDD; no frontend, React e Next.js. Sou formado em Sistemas de Informação pela UNIFEI.',
      },
      {
        title: 'Para onde vou',
        text: 'Estou migrando para AI Engineering: aplico Spec-Driven Development e harness engineering para agentes, e estudo LLMs, RAG e agentes.',
      },
    ],
  },
}

export function getProfile(): Profile {
  return profile
}

const contactLinks: ContactLink[] = [
  {
    kind: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/marcospaul0/',
  },
  { kind: 'github', label: 'GitHub', href: 'https://github.com/MarcosPaul0' },
  {
    kind: 'email',
    label: 'marcosphip7@gmail.com',
    href: 'mailto:marcosphip7@gmail.com',
  },
]

export function getContactLinks(): ContactLink[] {
  return contactLinks
}

const experiences: Experience[] = [
  {
    company: 'HVEX',
    role: 'Analista Desenvolvedor Pleno',
    location: 'Itajubá, MG',
    start: '2022-01',
    summary: 'Desenvolvimento de ponta a ponta de sistemas para o setor de energia.',
    achievements: [
      {
        label: 'APIs',
        acronym: true,
        text: 'REST em .NET e Node.js com Clean Architecture, DDD e testes.',
      },
      { label: 'Dados', text: 'PostgreSQL, RabbitMQ e Redis.' },
      { label: 'Front e entrega', text: 'React e Next.js, Docker e GitHub Actions.' },
      { label: 'IA', text: 'IA aplicada ao fluxo de desenvolvimento.' },
    ],
  },
]

/** Newest first; ties keep the data order. */
export function sortByStartDesc(items: Experience[]): Experience[] {
  return [...items].sort((a, b) => b.start.localeCompare(a.start))
}

export function getExperiences(): Experience[] {
  return sortByStartDesc(experiences)
}

const education: Education[] = [
  {
    course: 'Sistemas de Informação',
    institution: 'Universidade Federal de Itajubá',
    startYear: 2020,
    endYear: 2025,
  },
]

export function getEducation(): Education[] {
  return education
}

const studyTopics: StudyTopic[] = [
  {
    name: 'LLMs e engenharia de prompt',
    description: 'Como os modelos funcionam e como escrever prompts confiáveis.',
  },
  {
    name: 'RAG e embeddings',
    description: 'Busca semântica e recuperação de contexto para respostas fundamentadas.',
  },
  {
    name: 'Agentes, tool use e MCP',
    description: 'Agentes que usam ferramentas e se conectam a sistemas via MCP.',
  },
  {
    name: 'Avaliação de sistemas com LLM (evals)',
    description: 'Medir qualidade e regressões de aplicações com LLM.',
  },
]

export function getStudyTopics(): StudyTopic[] {
  return studyTopics
}

const stackGroups: StackGroup[] = [
  {
    category: 'Backend',
    items: ['C#', '.NET', 'ASP.NET Core', 'Node.js', 'NestJS', 'Clean Architecture', 'DDD'],
  },
  {
    category: 'Frontend',
    items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    category: 'Dados e mensageria',
    items: ['PostgreSQL', 'Redis', 'RabbitMQ'],
  },
  {
    category: 'DevOps',
    items: ['Docker', 'GitHub Actions'],
  },
  {
    category: 'IA no desenvolvimento',
    items: ['Spec-Driven Development', 'Harness engineering para agentes'],
  },
]

export function getStackGroups(): StackGroup[] {
  return stackGroups
}

export const navItems: NavItem[] = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#estudos', label: 'Estudos' },
  { href: '#stack', label: 'Stack' },
]

export const contactCta: NavItem = { href: '#contato', label: 'Fale comigo' }
