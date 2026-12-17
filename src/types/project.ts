export type ProjectIllustration = 'dashboard' | 'board' | 'ranking'

export type Project = {
  id: string
  title: string
  /** Shown in the window bar of the preview */
  slug: string
  illustration: ProjectIllustration
  problem: string
  solution: string
  /** Only what the project's README states: no metrics or users that were not informed */
  result: string
  tags: string[]
  /** Muted loop shown on hover; without it the card shows only the illustration */
  previewVideo?: string
  featured?: boolean
  repositoryUrl?: string
  liveUrl?: string
}
