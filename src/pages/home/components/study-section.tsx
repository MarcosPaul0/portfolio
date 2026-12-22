import { useRef } from 'react'

import { Section, SectionHeading } from '@/components/section'
import { getStudyTopics } from '@/services/profile'
import type { StudyTopic } from '@/types/profile'

import { useInView } from '../hooks/use-in-view'

function StudyCard({ topic, number }: { topic: StudyTopic; number: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref)

  return (
    <li
      ref={ref}
      data-in-view={inView || undefined}
      className="flex min-h-59.5 flex-col gap-3.5 rounded-tile border bg-card px-5 py-6 blur-fade"
    >
      <span className="font-mono text-label text-primary">{String(number).padStart(2, '0')}</span>
      <h3 className="text-lg leading-topic font-semibold tracking-near">{topic.name}</h3>
      <p className="mt-auto text-sm leading-note text-muted-foreground">{topic.description}</p>
    </li>
  )
}

export function StudySection() {
  return (
    <Section id="estudos">
      <SectionHeading
        id="estudos"
        eyebrow="04 / Rumo a AI Engineer"
        title="O que estou estudando"
      />
      <ol className="mt-14 grid gap-4 stagger snug:grid-cols-2 wide:grid-cols-4">
        {getStudyTopics().map((topic, index) => (
          <StudyCard key={topic.name} topic={topic} number={index + 1} />
        ))}
      </ol>
    </Section>
  )
}
