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
  about: [
    'Sou engenheiro de software full stack com quase 5 anos de experiência. Hoje, na HVEX, desenvolvo sistemas para o setor de energia e participo dos projetos de ponta a ponta, da modelagem de dados ao deploy.',
    'No backend trabalho com .NET (C#) e Node.js, aplicando Clean Architecture e DDD; no frontend, com React e Next.js. Sou formado em Sistemas de Informação pela Universidade Federal de Itajubá.',
    'Agora estou levando a carreira para AI Engineering: já uso IA no fluxo de desenvolvimento, com Spec-Driven Development e harness engineering para agentes, e estudo LLMs, RAG e agentes.',
  ],
  languages: [
    { name: 'Português', level: 'nativo' },
    { name: 'Inglês', level: 'intermediário' },
  ],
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
    summary: 'Sistemas para o setor de energia, de ponta a ponta: da modelagem de dados ao deploy.',
    achievements: [
      'Desenvolvo APIs REST em .NET e Node.js com Clean Architecture e DDD, cobertas por testes unitários e de integração.',
      'Modelo e gerencio dados em PostgreSQL e uso RabbitMQ e Redis para processamento assíncrono, filas e cache.',
      'Construo interfaces em React e Next.js e conteinerizo as aplicações com Docker, com testes e deploy automatizados no GitHub Actions.',
      'Aplico IA no fluxo de desenvolvimento, com Spec-Driven Development e harness engineering para agentes.',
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
    description:
      'Como os modelos de linguagem funcionam, onde falham e como escrever instruções que produzem saídas confiáveis.',
  },
  {
    name: 'RAG e embeddings',
    description:
      'Busca semântica com embeddings para que o modelo responda com base em documentos e dados próprios.',
  },
  {
    name: 'Agentes, tool use e MCP',
    description:
      'Agentes que chamam ferramentas e se conectam a sistemas reais pelo Model Context Protocol.',
  },
  {
    name: 'Avaliação de sistemas com LLM (evals)',
    description:
      'Medir a qualidade das respostas com conjuntos de teste e métricas, do jeito que se testa qualquer software.',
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
