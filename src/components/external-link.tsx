import type { ComponentProps } from 'react'

type ExternalLinkProps = Omit<ComponentProps<'a'>, 'target' | 'rel'> & {
  href: string
}

const isOtherDomain = (href: string) => /^https?:\/\//.test(href)

/**
 * Every link of the site goes through this component: links to another
 * domain always open in a new tab with rel="noopener noreferrer" (LINK-01).
 */
export function ExternalLink({ href, ...props }: ExternalLinkProps) {
  const newTab = isOtherDomain(href)
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return <a href={href} {...props} {...newTab} />
}
