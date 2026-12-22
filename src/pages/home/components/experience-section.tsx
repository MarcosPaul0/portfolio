import { GraduationCap } from 'lucide-react'
import type { ReactNode } from 'react'

import { Section, SectionHeading } from '@/components/section'
import { formatPeriod } from '@/lib/format-period'
import { getEducation, getExperiences } from '@/services/profile'

type TimelineRowProps = {
  period: string
  detail: string
  children: ReactNode
}

function TimelineRow({ period, detail, children }: TimelineRowProps) {
  return (
    <li className="grid gap-7 border-t py-8 wide:grid-cols-(--cols-row) wide:gap-8">
      <div className="flex flex-col gap-1.5 font-mono text-label text-muted-foreground">
        <span className="text-primary uppercase">{period}</span>
        <span>{detail}</span>
      </div>
      {children}
    </li>
  )
}

export function ExperienceSection() {
  return (
    <Section id="experiencia">
      <SectionHeading id="experiencia" eyebrow="02 / Trajetória" title="Experiência" />
      <ol className="mt-14">
        {getExperiences().map((experience) => (
          <TimelineRow
            key={`${experience.company}-${experience.start}`}
            period={formatPeriod(experience.start, experience.end)}
            detail={experience.location}
          >
            <div>
              <h3 className="text-subhead font-semibold tracking-near">
                {experience.role}{' '}
                <span className="font-normal text-muted-foreground">· {experience.company}</span>
              </h3>
              <p className="mt-2.5 mb-5 max-w-170 text-base leading-copy text-muted-foreground">
                {experience.summary}
              </p>
              <ul className="grid grid-cols-2 gap-3">
                {experience.achievements.map((achievement) => (
                  <li
                    key={achievement.label}
                    className="rounded-panel border p-4 text-sm leading-note text-muted-foreground"
                  >
                    <h4
                      className={`mb-1.5 font-mono text-tag leading-note text-primary ${achievement.acronym ? '' : 'uppercase'}`}
                    >
                      {achievement.label}
                    </h4>
                    <p>{achievement.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </TimelineRow>
        ))}
        {getEducation().map((item) => (
          <TimelineRow
            key={item.course}
            period={`${item.startYear} — ${item.endYear}`}
            detail="Formação"
          >
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="inline-flex size-10.5 shrink-0 items-center justify-center rounded-control border text-primary"
              >
                <GraduationCap className="size-4.5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{item.course}</h3>
                <p className="mt-1 text-ui text-muted-foreground">{item.institution}</p>
              </div>
            </div>
          </TimelineRow>
        ))}
      </ol>
    </Section>
  )
}
