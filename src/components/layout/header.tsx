import { Menu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Button, buttonVariants } from '@/components/ui/button'
import { useActiveSection } from '@/hooks/use-active-section'
import { useReadingProgress } from '@/hooks/use-reading-progress'
import { cn } from '@/lib/utils'
import { contactCta, getProfile, navItems } from '@/services/profile'

const sectionIds = [...navItems, contactCta].map((item) => item.href.slice(1))

const navLinkClass =
  'relative text-muted-foreground transition-control hover:text-foreground after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100 aria-current:after:scale-x-100'

export function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const progressRef = useReadingProgress<HTMLDivElement>()
  const activeSection = useActiveSection(sectionIds)
  const current = (href: string) => (href === `#${activeSection}` ? true : undefined)

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('a')?.focus({ preventScroll: true })
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus({ preventScroll: true })
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="header-transition sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-(--header-height) max-w-page items-center justify-between gap-6 px-6">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-brand font-semibold tracking-near"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-7.5 items-center justify-center rounded-item border border-input font-mono text-xs text-primary"
          >
            MP
          </span>
          <span>
            {getProfile().name}
            <span aria-hidden="true" className="text-primary">
              .
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 text-sm wide:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className={navLinkClass}
            >
              {item.label}
            </a>
          ))}
          <a
            href={contactCta.href}
            aria-current={current(contactCta.href)}
            className={buttonVariants({ size: 'xs' })}
          >
            {contactCta.label}
          </a>
        </nav>

        <Button
          ref={toggleRef}
          variant="outline"
          size="icon"
          className="wide:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <Menu aria-hidden="true" className="size-5" />
        </Button>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        data-testid="reading-progress"
        className="h-0.5 origin-left bg-primary"
      />

      {open && (
        <nav
          ref={menuRef}
          id="menu-mobile"
          aria-label="Menu móvel"
          className="flex animate-menu-in flex-col border-t px-6 pt-2 pb-4 text-base wide:hidden"
        >
          {[...navItems, contactCta].map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className={cn(
                'py-3 text-muted-foreground transition-control hover:text-foreground',
                item === contactCta && 'text-primary',
              )}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
