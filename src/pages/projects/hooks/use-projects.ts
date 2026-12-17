import { useEffect, useState } from 'react'

import { getProjects } from '@/services/projects'
import type { Project } from '@/types/project'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .finally(() => setIsLoading(false))
  }, [])

  return { projects, isLoading }
}
