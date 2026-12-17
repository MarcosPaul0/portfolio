import { ArrowUpRight } from 'lucide-react'

import { ExternalLink } from '@/components/external-link'
import { Section, SectionHeading } from '@/components/section'
import { getContactLinks } from '@/services/profile'

import { CopyEmail } from './copy-email'

export function ContactSection() {
  const links = getContactLinks()
  const email = links.find((link) => link.kind === 'email')

  return (
    <Section id="contato" last>
      <SectionHeading
        id="contato"
        eyebrow="06 / Contato"
        large
        title={
          <>
            Vamos conversar
            <span aria-hidden="true" className="text-primary">
              .
            </span>
          </>
        }
      />
      <p className="mt-5 mb-12 max-w-140 text-lede leading-intro text-muted-foreground">
        Quer falar sobre um projeto ou uma oportunidade? Me chame por um destes canais.
      </p>
      {email && <CopyEmail link={email} />}
      <ul className="mt-4 grid gap-4 snug:grid-cols-2">
        {links
          .filter((link) => link.kind !== 'email')
          .map((link) => (
            <li key={link.kind}>
              <ExternalLink
                href={link.href}
                className="group/link flex items-center justify-between rounded-tile border px-6 py-5.5 text-lg font-medium transition-control hover:text-primary"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4.5 transition-nudge group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </ExternalLink>
            </li>
          ))}
      </ul>
    </Section>
  )
}
