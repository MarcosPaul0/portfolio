import type {
  ContactLink,
  Education,
  Experience,
  Profile,
} from '@/types/profile'

const profile: Profile = {
  name: 'Marcos Paulo',
  headline:
    'Engenheiro de software full stack · .NET, Node.js e React · rumo a AI Engineer',
  location: 'Itajubá, MG',
  photoAlt: 'Foto de Marcos Paulo',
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
