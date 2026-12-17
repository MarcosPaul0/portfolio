import { Menu, X } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getProfile, navItems } from '@/services/profile'

const itemClass =
  'rounded-md text-muted-foreground transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-(--header-height) max-w-5xl items-center justify-between px-6">
        <a href="#inicio" className="font-semibold tracking-tight">
          {getProfile().name}
          <span className="text-primary">.</span>
        </a>

        <nav aria-label="Seções" className="hidden gap-6 text-sm sm:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={itemClass}>
              {item.label}
            </a>
          ))}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Seções (menu)"
          className="border-t bg-background px-6 py-4 sm:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(itemClass, 'block py-2 text-base')}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
