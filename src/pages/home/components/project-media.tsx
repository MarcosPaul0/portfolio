import { ImageOff } from 'lucide-react'

import type { Project } from '@/types/project'

import type { ProjectPreview } from '../hooks/use-project-preview'
import { ProjectIllustration } from './project-illustration'

const badgeClass =
  'absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border bg-background/85 px-2.5 py-1.25 text-xs text-foreground'

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-2.5">
      <path d={playing ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M6 3l14 9-14 9z'} />
    </svg>
  )
}

type ProjectMediaProps = {
  project: Project
  featured: boolean
  preview: ProjectPreview
}

export function ProjectMedia({ project, featured, preview }: ProjectMediaProps) {
  const { phase, started, manual, toggle, videoProps } = preview
  const failed = phase === 'error'
  const active = phase === 'playing' || phase === 'loading'

  return (
    <div
      className={`relative overflow-hidden rounded-frame border bg-background ${
        featured ? 'aspect-16/10 wide:aspect-auto wide:min-h-75.5 wide:flex-1' : 'aspect-2/1'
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
        <div className="relative flex min-h-0 flex-1">
          {!failed && <ProjectIllustration kind={project.illustration} />}
          {project.previewVideo && !failed && (
            <video
              {...videoProps}
              src={project.previewVideo}
              muted
              loop
              playsInline
              className={`absolute inset-0 size-full bg-background object-cover transition-opacity duration-(--dur-fast) ${started ? '' : 'opacity-0'}`}
            />
          )}
          {phase === 'loading' && !started && (
            <span data-testid="preview-skeleton" className="absolute inset-0 skeleton" />
          )}
        </div>
      </div>
      {failed && (
        <p className="absolute inset-0 flex flex-col items-center justify-center gap-2 pt-7.75 text-sm text-muted-foreground">
          <ImageOff aria-hidden="true" className="size-5" />
          Prévia indisponível
        </p>
      )}
      {project.previewVideo && !failed && !manual && (
        <span className={badgeClass}>
          <PlayIcon playing={false} />
          Prévia em vídeo
        </span>
      )}
      {project.previewVideo && !failed && manual && (
        <button
          type="button"
          onClick={toggle}
          className={`${badgeClass} z-3 cursor-pointer after:absolute after:-inset-2.25`}
        >
          <PlayIcon playing={active} />
          {active ? 'Pausar prévia' : 'Reproduzir prévia'}
        </button>
      )}
    </div>
  )
}
