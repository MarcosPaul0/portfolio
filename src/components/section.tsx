import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SectionProps = {
  id: string
  title: string
  eyebrow?: string
  children: ReactNode
  className?: string
}

/** Shared shell of every page section: anchor id, rhythm and heading scale. */
export function Section({ id, title, eyebrow, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('flex flex-col gap-8 border-t py-16 sm:py-20', className)}
    >
      <header className="flex flex-col gap-2">
        {eyebrow && (
          <p className="font-mono text-sm text-primary">{eyebrow}</p>
        )}
        <h2
          id={`${id}-title`}
          className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
      </header>
      {children}
    </section>
  )
}
