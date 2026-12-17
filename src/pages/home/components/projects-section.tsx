import { Section, SectionHeading } from '@/components/section'
import { getProjects } from '@/services/projects'
import type { Project } from '@/types/project'

import { ProjectCard } from './project-card'

type ProjectsSectionProps = {
  projects?: Project[]
}

export function ProjectsSection({ projects = getProjects() }: ProjectsSectionProps) {
  return (
    <Section id="projetos">
      <SectionHeading id="projetos" eyebrow="03 / Projetos" title="O que construí" />
      {projects.length === 0 ? (
        <p className="text-muted-foreground">Projetos em breve.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className={project.featured ? 'sm:col-span-2' : undefined}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
