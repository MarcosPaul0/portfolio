import type { ContactLink, Profile } from '@/types/profile'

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
