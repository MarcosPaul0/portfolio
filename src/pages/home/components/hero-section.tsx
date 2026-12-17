import { MapPin } from 'lucide-react'

import photo from '@/assets/marcos-paulo.jpg'
import { getProfile } from '@/services/profile'

export function HeroSection() {
  const profile = getProfile()

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="flex flex-col-reverse items-start gap-10 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-24"
    >
      <div className="flex max-w-2xl flex-col gap-5">
        <p className="font-mono text-sm text-primary">Olá, eu sou</p>
        <h1
          id="inicio-title"
          className="font-heading text-5xl font-semibold tracking-tight text-balance sm:text-6xl"
        >
          {profile.name}
        </h1>
        <p className="text-lg text-pretty text-muted-foreground sm:text-xl">
          {profile.headline}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.location}
        </p>
      </div>
      <img
        src={photo}
        alt={profile.photoAlt}
        width={460}
        height={460}
        className="size-36 shrink-0 rounded-full object-cover ring-2 ring-primary ring-offset-4 ring-offset-background sm:size-48"
      />
    </section>
  )
}
