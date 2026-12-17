import { Mail } from 'lucide-react'

import { GithubIcon, LinkedinIcon } from './brand-icons'
import type { ContactLink } from '@/types/profile'

const icons = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
} satisfies Record<ContactLink['kind'], unknown>

export function ContactIcon({
  kind,
  className,
}: {
  kind: ContactLink['kind']
  className?: string
}) {
  const Icon = icons[kind]
  return <Icon className={className} aria-hidden="true" />
}
