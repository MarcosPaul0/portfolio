import { Sparkles } from 'lucide-react'

import { Section, SectionHeading } from '@/components/section'
import { getStudyTopics } from '@/services/profile'

export function StudySection() {
  const topics = getStudyTopics()

  return (
    <Section id="estudos">
      <SectionHeading id="estudos" eyebrow="04 / Rumo a AI Engineer" title="O que estou estudando" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {topics.map((topic) => (
          <li key={topic.name} className="flex gap-4 rounded-xl border bg-card p-5">
            <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-medium">{topic.name}</h3>
              <p className="text-sm text-pretty text-muted-foreground">{topic.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
