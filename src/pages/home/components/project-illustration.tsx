import type { ProjectIllustration as Kind } from '@/types/project'

const boxClass = 'rounded-item border bg-card'

function Dashboard() {
  const bars = ['pct-h-40', 'pct-h-62', 'pct-h-48', 'pct-h-78', 'pct-h-66', 'pct-h-90', 'pct-h-72', 'pct-h-56']
  return (
    <div className="grid flex-1 grid-cols-(--cols-sidebar) gap-3.5 p-3.5">
      <div className="flex flex-col gap-2">
        <span className="h-2 rounded-sm bg-primary/60" />
        <span className="h-2 rounded-sm bg-muted" />
        <span className="h-2 rounded-sm bg-muted" />
        <span className="h-2 rounded-sm bg-muted" />
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="grid grid-cols-3 gap-2.5">
          <span className={`h-12 ${boxClass}`} />
          <span className={`h-12 ${boxClass}`} />
          <span className={`h-12 ${boxClass}`} />
        </div>
        <div className={`flex flex-1 items-end gap-2 p-3 ${boxClass}`}>
          {bars.map((height) => (
            <span
              key={height}
              className={`flex-1 rounded-xs ${height} ${height === 'pct-h-90' ? 'bg-primary' : 'bg-primary/35'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Board() {
  const columns = [
    { name: 'Fila', cards: 3 },
    { name: 'Produção', cards: 2, active: true },
    { name: 'Entrega', cards: 1 },
    { name: 'Aceite', cards: 2 },
  ]
  return (
    <div className="grid flex-1 grid-cols-4 gap-2.5 p-3.5">
      {columns.map((column) => (
        <div key={column.name} className="flex flex-col gap-2">
          <span className="font-mono text-micro text-muted-foreground">{column.name}</span>
          {Array.from({ length: column.cards }, (_, index) => (
            <span
              key={index}
              className={`h-9 shrink-0 rounded-chip border ${column.active && index === 0 ? 'border-primary bg-brand-tint' : 'bg-card'}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

function Ranking() {
  const bars = ['pct-w-92', 'pct-w-81', 'pct-w-74', 'pct-w-63', 'pct-w-55', 'pct-w-47']
  return (
    <div className="rank-list flex flex-1 flex-col justify-center-safe gap-2.25 px-4.5 py-3.5">
      {bars.map((width, index) => (
        <div key={width} className="grid grid-cols-(--cols-ranking) items-center gap-3">
          <span className="rank-number font-mono text-micro text-muted-foreground" />
          <span className="h-2 rounded-sm bg-muted" />
          <span className={`h-2 rounded-sm ${width} ${index < 3 ? 'bg-primary' : 'bg-primary/35'}`} />
        </div>
      ))}
    </div>
  )
}

const illustrations = { dashboard: Dashboard, board: Board, ranking: Ranking } satisfies Record<
  Kind,
  unknown
>

/** Schematic drawing of the project's interface, used while there is no real screenshot. */
export function ProjectIllustration({ kind }: { kind: Kind }) {
  const Illustration = illustrations[kind]
  return <Illustration />
}
