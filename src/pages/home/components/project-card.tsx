import { ArrowRight, Code, ExternalLink as ExternalLinkIcon } from 'lucide-react'
import { useEffect, useRef, type Ref } from 'react'

import { ExternalLink } from '@/components/external-link'
import { Button, buttonVariants } from '@/components/ui/button'
import type { NumberedProject } from '@/services/projects'

import { useProjectPreview } from '../hooks/use-project-preview'
import { ProjectMedia } from './project-media'

const actionClass = buttonVariants({ variant: 'outline', size: 'sm' })

function LiveLink({ project }: { project: NumberedProject }) {
  const tipId = `${project.id}-live-tip`

  if (project.liveUrl) {
    return (
      <ExternalLink href={project.liveUrl} className={actionClass}>
        <ExternalLinkIcon aria-hidden="true" className="size-3.75" />
        Ver online
      </ExternalLink>
    )
  }
  return (
    <span className="group/tip relative">
      <Button variant="outline" size="sm" type="button" aria-disabled="true" aria-describedby={tipId}>
        <ExternalLinkIcon aria-hidden="true" className="size-3.75" />
        Ver online
      </Button>
      <span
        role="tooltip"
        id={tipId}
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 rounded-item border bg-muted px-2.5 py-1.5 text-xs whitespace-nowrap opacity-0 transition duration-(--dur-fast) group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100 group-focus-within/tip:delay-300 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-hover/tip:delay-300"
      >
        Sem deploy por enquanto
      </span>
    </span>
  )
}

type FeaturedDetailsProps = {
  project: NumberedProject
  titleRef: Ref<HTMLHeadingElement>
}

function FeaturedDetails({ project, titleRef }: FeaturedDetailsProps) {
  const story = [
    { label: 'Problema', text: project.problem, labelClass: 'text-muted-foreground', textClass: '' },
    { label: 'Solução', text: project.solution, labelClass: 'text-muted-foreground', textClass: 'text-muted-foreground' },
    { label: 'Resultado', text: project.result, labelClass: 'text-primary', textClass: 'text-muted-foreground' },
  ]

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4.5 px-2.5 py-1.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-primary px-2.5 py-0.75 text-xs font-medium text-primary-foreground">
          Em destaque
        </span>
        <span className="font-mono text-xs text-muted-foreground">{project.position}</span>
      </div>
      <h3
        ref={titleRef}
        tabIndex={-1}
        className="-mt-1.5 text-feature leading-feature font-semibold tracking-feature outline-none"
      >
        {project.title}
      </h3>
      <dl className="grid gap-5 snug:grid-cols-3">
        {story.map((item) => (
          <div key={item.label}>
            <dt className={`font-mono text-tag tracking-caps uppercase ${item.labelClass}`}>
              {item.label}
            </dt>
            <dd className={`mt-1.5 text-ui leading-note ${item.textClass}`}>{item.text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3.5 border-t pt-4.5">
        <ul aria-label="Tecnologias" className="flex min-w-0 flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-chip bg-muted px-2 py-1 font-mono text-tag">
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex gap-2.5">
          {project.repositoryUrl && (
            <ExternalLink href={project.repositoryUrl} className={actionClass}>
              <Code aria-hidden="true" className="size-3.75" />
              Código
            </ExternalLink>
          )}
          <LiveLink project={project} />
        </div>
      </div>
    </div>
  )
}

type TileDetailsProps = {
  project: NumberedProject
  onSelect: () => void
}

function TileDetails({ project, onSelect }: TileDetailsProps) {
  return (
    <>
      <div className="flex flex-1 flex-col gap-2 px-1.5 pb-1">
        <span className="font-mono text-xs text-muted-foreground">{project.position}</span>
        <h3 className="text-xl leading-tile font-semibold tracking-tile">{project.title}</h3>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-control group-focus-within/card:text-primary group-hover/card:text-primary"
        >
          Ver em destaque
          <ArrowRight className="size-3.5 transition-nudge group-focus-within/card:translate-x-0.75 group-hover/card:translate-x-0.75" />
        </span>
      </div>
      <button
        type="button"
        aria-label={`Ver ${project.title} em destaque`}
        onClick={onSelect}
        className="absolute inset-0 z-2 cursor-pointer rounded-project"
      />
    </>
  )
}

type ProjectCardProps = {
  project: NumberedProject
  featured: boolean
  /** Short entrance for browsers without view transitions */
  animated: boolean
  titleRef: Ref<HTMLHeadingElement>
  onSelect: () => void
}

export function ProjectCard({ project, featured, animated, titleRef, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLLIElement>(null)
  const preview = useProjectPreview()

  useEffect(() => {
    cardRef.current?.style.setProperty('view-transition-name', `project-${project.id}`)
  }, [project.id])

  return (
    <li
      ref={cardRef}
      data-featured={featured}
      {...preview.cardProps}
      className={`group/card relative flex min-w-0 flex-col gap-4 rounded-project border bg-card p-3.5 transition-card focus-within:border-primary/40 hover:border-primary/40 motion-safe:focus-within:-translate-y-0.5 motion-safe:hover:-translate-y-0.5 ${
        featured
          ? 'ring-1 ring-primary/35 wide:col-span-2 wide:row-span-2'
          : 'motion-safe:active:translate-y-0 motion-safe:active:scale-press'
      } ${featured && animated ? 'animate-swap-in' : ''}`}
    >
      <ProjectMedia project={project} featured={featured} preview={preview} />
      {featured ? (
        <FeaturedDetails project={project} titleRef={titleRef} />
      ) : (
        <TileDetails project={project} onSelect={onSelect} />
      )}
    </li>
  )
}
