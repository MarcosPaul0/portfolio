import { Languages } from 'lucide-react'

import { Section, SectionHeading } from '@/components/section'
import { getProfile } from '@/services/profile'

export function AboutSection() {
  const { about, languages } = getProfile()

  return (
    <Section id="sobre">
      <SectionHeading id="sobre" eyebrow="01 / Sobre" title="Quem sou eu" />
      <div className="grid gap-10 md:grid-cols-3">
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-2">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="h-fit rounded-xl border bg-card p-6">
          <h3 className="flex items-center gap-2 text-sm font-medium">
            <Languages className="size-4 text-primary" aria-hidden="true" />
            Idiomas
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
            {languages.map((language) => (
              <li key={language.name}>
                {language.name} — {language.level}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  )
}
