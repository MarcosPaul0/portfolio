import { Section, SectionHeading } from '@/components/section'
import { getProfile } from '@/services/profile'

export function AboutSection() {
  const { statement, topics } = getProfile().about

  return (
    <Section id="sobre">
      <SectionHeading id="sobre" eyebrow="01 / Sobre" title="Quem sou eu" />
      <p className="mt-10 max-w-250 text-statement leading-statement tracking-near text-balance wide:mt-14 wide:text-title">
        {statement}
      </p>
      <div className="mt-12 grid gap-10 wide:mt-16 wide:grid-cols-2 wide:gap-16">
        {topics.map((topic) => (
          <div key={topic.title} className="border-t pt-6">
            <h3 className="font-mono text-label text-primary">{topic.title}</h3>
            <p className="mt-4 text-lg leading-body text-pretty text-muted-foreground">
              {topic.text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
