import { Check, CircleAlert, Copy, LoaderCircle } from 'lucide-react'
import { useCallback, useRef } from 'react'

import { ExternalLink } from '@/components/external-link'
import { Button } from '@/components/ui/button'
import type { ContactLink } from '@/types/profile'

import { useCopyToClipboard } from '../hooks/use-copy-to-clipboard'

const views = {
  idle: { label: 'Copiar e-mail', message: '', button: '', icon: <Copy className="size-4" /> },
  loading: {
    label: 'Copiando…',
    message: '',
    button: '',
    icon: <LoaderCircle className="size-4 animate-wait" />,
  },
  success: {
    label: 'E-mail copiado',
    message: 'E-mail copiado para a área de transferência.',
    button:
      'border-primary text-primary not-aria-disabled:hover:border-primary',
    icon: <Check strokeWidth={2.4} className="size-4 icon-draw" />,
  },
  error: {
    label: 'Tente de novo',
    message: 'Não foi possível copiar. O endereço foi selecionado: use Ctrl+C (⌘C no Mac).',
    button:
      'animate-shake border-destructive text-destructive not-aria-disabled:hover:border-destructive',
    icon: <CircleAlert className="size-4" />,
  },
} as const

export function CopyEmail({ link }: { link: ContactLink }) {
  const addressRef = useRef<HTMLSpanElement>(null)

  const selectAddress = useCallback(() => {
    if (addressRef.current) window.getSelection()?.selectAllChildren(addressRef.current)
  }, [])

  const { state, copy } = useCopyToClipboard(selectAddress)
  const view = views[state]

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-sheet border bg-card p-6">
      <div className="min-w-0">
        <p className="mb-1.5 font-mono text-xs text-muted-foreground">E-mail</p>
        <p className="text-statement font-medium tracking-near wrap-anywhere">
          <ExternalLink href={link.href} className="transition-control hover:text-primary">
            <span ref={addressRef}>{link.label}</span>
          </ExternalLink>
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        className={`min-w-44 ${view.button}`}
        aria-busy={state === 'loading'}
        onClick={() => copy(link.label)}
      >
        <span aria-hidden="true">{view.icon}</span>
        {view.label}
      </Button>
      <p
        aria-live="polite"
        className={`min-h-5 basis-full text-sm ${state === 'error' ? 'text-destructive' : 'text-primary'}`}
      >
        {view.message}
      </p>
    </div>
  )
}
