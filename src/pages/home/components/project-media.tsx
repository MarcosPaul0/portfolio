import type { Project } from '@/types/project'

import { ProjectIllustration } from './project-illustration'

type ProjectMediaProps = {
  project: Project
  featured: boolean
}

export function ProjectMedia({ project, featured }: ProjectMediaProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-frame border bg-background ${
        featured ? 'aspect-16/10 wide:aspect-auto wide:min-h-75 wide:flex-1' : 'aspect-2/1'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col transition-transform duration-(--dur-slow) motion-safe:group-focus-within/card:scale-103 motion-safe:group-hover/card:scale-103"
      >
        <div className="flex h-7.75 shrink-0 items-center gap-1.5 border-b px-3">
          <span className="size-2 rounded-full bg-input" />
          <span className="size-2 rounded-full bg-input" />
          <span className="size-2 rounded-full bg-input" />
          <span className="ml-2.5 font-mono text-micro text-muted-foreground">{project.slug}</span>
        </div>
        <ProjectIllustration kind={project.illustration} />
      </div>
    </div>
  )
}
