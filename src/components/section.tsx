import type { ReactNode } from 'react'

type SectionHeadingProps = {
  id: string
  /** "01 / Sobre" */
  eyebrow: string
  title: ReactNode
  large?: boolean
}

export function SectionHeading({ id, eyebrow, title, large }: SectionHeadingProps) {
  return (
    <header className="flex flex-col gap-4">
      <p className="font-mono text-label text-primary">{eyebrow}</p>
      <h2
        id={`${id}-title`}
        className={
          large
            ? 'text-closing leading-none font-semibold tracking-closing'
            : 'text-title leading-title font-semibold tracking-title wide:text-title-wide'
        }
      >
        {title}
      </h2>
    </header>
  )
}

type SectionProps = {
  id: string
  /** The last section has no divider below it */
  last?: boolean
  children: ReactNode
}

/** Shared shell of every section below the hero: anchor id, width and rhythm. */
export function Section({ id, last, children }: SectionProps) {
  return (
    <div className="mx-auto w-full max-w-page px-6">
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className={last ? 'pt-28 pb-30' : 'border-b py-28'}
      >
        {children}
      </section>
    </div>
  )
}
