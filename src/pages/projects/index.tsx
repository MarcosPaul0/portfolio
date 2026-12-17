import { ProjectCard } from './components/project-card'
import { useProjects } from './hooks/use-projects'

export function ProjectsPage() {
  const { projects, isLoading } = useProjects()

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Projetos</h1>
      {isLoading ? (
        <p className="text-muted-foreground">Carregando...</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  )
}
