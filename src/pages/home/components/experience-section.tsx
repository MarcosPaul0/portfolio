import { GraduationCap } from 'lucide-react'

import { Section, SectionHeading } from '@/components/section'
import { formatPeriod } from '@/lib/format-period'
import { getEducation, getExperiences } from '@/services/profile'

export function ExperienceSection() {
  const experiences = getExperiences()
  const education = getEducation()

  return (
    <Section id="experiencia">
      <SectionHeading id="experiencia" eyebrow="02 / Trajetória" title="Experiência" />
      <ol className="flex flex-col gap-10 border-l pl-6 sm:pl-8">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.start}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-7.5 size-3 rounded-full bg-primary ring-4 ring-background sm:-left-9.5"
            />
            <p className="font-mono text-xs tracking-wide text-primary uppercase">
              {formatPeriod(experience.start, experience.end)}
            </p>
            <h3 className="mt-2 text-xl font-semibold">
              {experience.role}{' '}
              <span className="text-muted-foreground">· {experience.company}</span>
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{experience.location}</p>
            <p className="mt-4 text-muted-foreground">{experience.summary}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {experience.achievements.map((achievement) => (
                <li key={achievement} className="flex gap-3 text-pretty">
                  <span aria-hidden="true" className="text-primary">
                    ▸
                  </span>
                  {achievement}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <GraduationCap className="size-5 text-primary" aria-hidden="true" />
          Formação
        </h3>
        <ul className="flex flex-col gap-2">
          {education.map((item) => (
            <li key={item.course} className="rounded-xl border bg-card p-5 text-muted-foreground">
              <span className="font-medium text-foreground">
                {item.course} — {item.institution} ({item.startYear} – {item.endYear})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
