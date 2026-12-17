import { ArrowDown } from 'lucide-react'

import photo from '@/assets/marcos-paulo.jpg'
import { ExternalLink } from '@/components/external-link'
import { buttonVariants } from '@/components/ui/button'
import { getContactLinks, getProfile } from '@/services/profile'

import { ContactIcon } from './contact-icon'

export function HeroSection() {
  const profile = getProfile()
  const [firstName, lastName] = profile.name.split(' ')
  const socialLinks = getContactLinks().filter((link) => link.kind !== 'email')

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative overflow-hidden border-b"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-hero-grid" />
      <div className="relative mx-auto grid max-w-page items-center gap-7 px-6 pt-24 pb-26 wide:grid-cols-(--cols-hero) wide:gap-16">
        <div className="flex min-w-0 flex-col gap-6">
          <p className="inline-flex items-center gap-2 self-start rounded-full border bg-card px-3 py-1.5 font-mono text-label text-muted-foreground">
            <span aria-hidden="true" className="size-1.75 rounded-full bg-primary" />
            {profile.status}
          </p>
          <h1
            id="inicio-title"
            className="text-hero leading-hero font-semibold tracking-hero snug:text-hero-snug wide:text-hero-wide"
          >
            {firstName} <br />
            {lastName}
            <span aria-hidden="true" className="text-primary">
              .
            </span>
          </h1>
          <p className="max-w-140 text-subhead leading-lede text-pretty text-muted-foreground">
            {profile.headline} <span className="text-foreground">{profile.goal}</span>
          </p>
          <ul className="flex flex-wrap gap-3">
            <li>
              <a href="#projetos" className={buttonVariants()}>
                Ver projetos
                <ArrowDown
                  aria-hidden="true"
                  className="size-4 transition-nudge group-hover/button:translate-y-0.5"
                />
              </a>
            </li>
            {socialLinks.map((link) => (
              <li key={link.kind}>
                <ExternalLink href={link.href} className={buttonVariants({ variant: 'outline' })}>
                  <ContactIcon kind={link.kind} className="size-4" />
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <dl className="mt-2 flex flex-wrap border-t pt-5">
            {profile.facts.map((fact) => (
              <div
                key={fact.label}
                className="mr-7 border-r pr-7 last:mr-0 last:border-r-0 last:pr-0"
              >
                <dt className="font-mono text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 text-ui font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative w-full max-w-95 justify-self-end">
          <span
            aria-hidden="true"
            className="absolute -top-3 -left-3 size-7.5 border-t-2 border-l-2 border-primary"
          />
          <span
            aria-hidden="true"
            className="absolute -right-3 bottom-11 size-7.5 border-r-2 border-b-2 border-primary"
          />
          <img
            src={photo}
            alt={profile.photoAlt}
            width={460}
            height={460}
            className="aspect-4/5 w-full rounded-portrait border bg-card object-cover"
          />
          <figcaption className="mt-3.5 flex justify-between font-mono text-xs text-muted-foreground">
            <span>{profile.location}</span>
            <span>{profile.photoTagline}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
