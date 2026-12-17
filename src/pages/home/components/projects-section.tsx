import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { ExternalLink } from '@/components/external-link'
import { Section, SectionHeading } from '@/components/section'
import { allRepositoriesUrl, getProjects, highlightProject } from '@/services/projects'
import type { Project } from '@/types/project'

import { useMediaQuery } from '../hooks/use-media-query'
import { ProjectCard } from './project-card'

type ProjectsSectionProps = {
  projects?: Project[]
}

export function ProjectsSection({ projects = getProjects() }: ProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id)
  const [animated, setAnimated] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const titleRef = useRef<HTMLHeadingElement>(null)

  const select = (project: Project) => {
    const useViewTransition = 'startViewTransition' in document && !reducedMotion
    const apply = () =>
      flushSync(() => {
        setSelectedId(project.id)
        setAnimated(!useViewTransition)
        setAnnouncement(`${project.title} em destaque`)
      })
    const focusTitle = () => titleRef.current?.focus({ preventScroll: true })

    if (!useViewTransition) {
      apply()
      focusTitle()
      return
    }
    document.startViewTransition(apply).finished.then(focusTitle, focusTitle)
  }

  return (
    <Section id="projetos">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="projetos" eyebrow="03 / Projetos" title="O que construí" />
        <p className="max-w-90 text-ui leading-intro text-muted-foreground">
          Problema, solução e resultado de cada projeto. Clique num card para trazê-lo ao destaque.
        </p>
      </div>
      {projects.length === 0 ? (
        <p className="text-muted-foreground">Projetos em breve.</p>
      ) : (
        <>
          <p aria-live="polite" className="sr-only">
            {announcement}
          </p>
          <ul aria-label="Projetos" className="grid gap-4 wide:grid-cols-3">
            {highlightProject(projects, selectedId).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={project.id === selectedId}
                animated={animated}
                titleRef={titleRef}
                onSelect={() => select(project)}
              />
            ))}
          </ul>
        </>
      )}
      <ExternalLink
        href={allRepositoriesUrl}
        className="group/link mt-10 inline-flex items-center gap-2 text-base font-medium transition-control hover:text-primary"
      >
        Ver todos os projetos no GitHub
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-nudge group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        />
      </ExternalLink>
    </Section>
  )
}
