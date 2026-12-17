export type Language = {
  name: string
  level: string
}

export type Profile = {
  name: string
  headline: string
  /** Highlighted end of the headline */
  goal: string
  status: string
  facts: { label: string; value: string }[]
  location: string
  photoAlt: string
  photoTagline: string
  about: string[]
  languages: Language[]
}

export type ContactLink = {
  kind: 'linkedin' | 'github' | 'email'
  label: string
  href: string
}

export type Experience = {
  company: string
  role: string
  location: string
  /** YYYY-MM */
  start: string
  /** YYYY-MM; absent while it is the current job */
  end?: string
  summary: string
  /** 1 to 4 items */
  achievements: Achievement[]
}

export type Achievement = {
  label: string
  /** Shown as written; other labels are set in uppercase */
  acronym?: boolean
  text: string
}

export type Education = {
  course: string
  institution: string
  startYear: number
  endYear: number
}

export type StudyTopic = {
  name: string
  description: string
}

export type StackGroup = {
  category: string
  items: string[]
}

export type NavItem = {
  href: `#${string}`
  label: string
}
