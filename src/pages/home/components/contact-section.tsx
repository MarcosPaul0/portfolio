import { ExternalLink } from '@/components/external-link'
import { Section, SectionHeading } from '@/components/section'
import { getContactLinks } from '@/services/profile'
import type { ContactLink } from '@/types/profile'

import { ContactIcon } from './contact-icon'

type ContactSectionProps = {
  links?: ContactLink[]
}

export function ContactSection({ links = getContactLinks() }: ContactSectionProps) {
  return (
    <Section id="contato" last>
      <SectionHeading id="contato" eyebrow="06 / Contato" title="Vamos conversar" />
      <p className="max-w-2xl text-lg text-muted-foreground">
        Quer falar sobre um projeto ou uma oportunidade? Me chame por um destes
        canais.
      </p>
      <ul className="grid gap-3 sm:grid-cols-3">
        {links.map((link) => (
          <li key={link.kind}>
            <ExternalLink
              href={link.href}
              className="flex items-center gap-3 rounded-xl border bg-card p-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <ContactIcon kind={link.kind} className="size-5 shrink-0" />
              <span className="truncate">{link.label}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}
