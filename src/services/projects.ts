import type { Project } from '@/types/project'

const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfólio',
    description: 'Este site, feito com Vite, React, Tailwind CSS e shadcn/ui.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
  },
]

export async function getProjects(): Promise<Project[]> {
  return projects
}
