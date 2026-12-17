import { Section, SectionHeading } from '@/components/section'
import { getProfile } from '@/services/profile'

export function AboutSection() {
  const { about, languages } = getProfile()
  const [statement, ...paragraphs] = about

  return (
    <Section id="sobre">
      <div className="grid gap-7 wide:grid-cols-(--cols-about) wide:gap-16">
        <div>
          <SectionHeading id="sobre" eyebrow="01 / Sobre" title="Quem sou eu" />
          <div className="mt-8 flex flex-col gap-2.5 rounded-frame border bg-card p-5">
            <h3 className="font-mono text-xs text-muted-foreground">Idiomas</h3>
            <ul className="flex flex-col gap-2.5">
              {languages.map((language) => (
                <li key={language.name} className="flex justify-between text-ui">
                  <span>{language.name}</span> <span className="text-muted-foreground">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-5.5 pt-8.5 text-lg leading-body text-muted-foreground">
          <p className="text-statement leading-statement tracking-near text-foreground">{statement}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  )
}
