import { Section, SectionHeading } from '@/components/section'
import { getStackGroups } from '@/services/profile'

export function StackSection() {
  return (
    <Section id="stack">
      <SectionHeading id="stack" eyebrow="05 / Stack" title="Tecnologias" />
      <div className="mt-14">
        {getStackGroups().map((group) => (
          <div
            key={group.category}
            className="grid items-center gap-7 border-t py-5 wide:grid-cols-(--cols-row) wide:gap-8"
          >
            <h3 className="font-mono text-label text-muted-foreground">{group.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-item border px-3 py-1.5 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
