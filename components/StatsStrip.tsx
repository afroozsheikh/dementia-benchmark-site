interface Stat {
  label: string
  value: number | string
}

interface StatsStripProps {
  stats: Stat[]
}

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
      {stats.map(({ label, value }) => (
        <div
          key={label}
          data-testid="stat-tile"
          className="bg-brand-card rounded-lg p-4 text-center"
        >
          <div className="text-2xl font-bold text-brand-accent">{value}</div>
          <div className="text-xs text-slate-400 mt-1">{label}</div>
        </div>
      ))}
    </div>
  )
}
