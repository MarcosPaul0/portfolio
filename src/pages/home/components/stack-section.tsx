import { Section, SectionHeading } from '@/components/section'
import { Badge } from '@/components/ui/badge'
import { getStackGroups } from '@/services/profile'

export function StackSection() {
  const groups = getStackGroups()

  return (
    <Section id="stack">
      <SectionHeading id="stack" eyebrow="05 / Stack" title="Tecnologias" />
      <dl className="grid gap-6 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.category} className="flex flex-col gap-3">
            <dt className="text-sm font-medium text-muted-foreground">{group.category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge variant="outline" className="h-7 px-3 text-sm">
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
