export type Language = {
  name: string
  level: string
}

export type Profile = {
  name: string
  headline: string
  location: string
  photoAlt: string
  about: string[]
  languages: Language[]
}
