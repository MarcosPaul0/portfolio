import { ArrowUpRight, Code } from 'lucide-react'

import { ExternalLink } from '@/components/external-link'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { Project } from '@/types/project'

type ProjectCardProps = {
  project: Project
}

const linkClass =
  'inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline'

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        'h-full transition-colors hover:ring-primary/40',
        project.featured && 'ring-primary/40',
      )}
    >
      <CardHeader>
        {project.featured && <Badge className="mb-2">Destaque</Badge>}
        <CardTitle className={cn('text-lg', project.featured && 'text-2xl')}>
          {project.title}
        </CardTitle>
        <CardDescription className="text-pretty">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-wrap content-start gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </CardContent>
      {(project.repositoryUrl || project.liveUrl) && (
        <CardFooter className="gap-5">
          {project.repositoryUrl && (
            <ExternalLink href={project.repositoryUrl} className={linkClass}>
              <Code className="size-4" aria-hidden="true" />
              Código
            </ExternalLink>
          )}
          {project.liveUrl && (
            <ExternalLink href={project.liveUrl} className={linkClass}>
              <ArrowUpRight className="size-4" aria-hidden="true" />
              Ver online
            </ExternalLink>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
