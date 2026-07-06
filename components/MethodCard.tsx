interface MethodCardProps {
  label: string
  title: string
  recommended?: boolean
  cost: string
  venue: string
  children: React.ReactNode
}

export function MethodCard({ label, title, recommended, cost, venue, children }: MethodCardProps) {
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-5 my-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <span className="text-sky-400 font-mono font-bold text-sm bg-slate-900 px-2 py-1 rounded">
            {label}
          </span>
          <span className="text-slate-100 font-semibold text-base">{title}</span>
        </div>
        {recommended && (
          <span className="shrink-0 text-xs font-semibold text-sky-300 bg-sky-900/40 border border-sky-700/50 px-2 py-1 rounded-full">
            ⭐ Recommended · AAAI
          </span>
        )}
      </div>
      <div className="text-slate-300 text-sm leading-relaxed mb-4">{children}</div>
      <div className="flex gap-3 text-xs flex-wrap">
        <span className="bg-slate-700/60 text-slate-400 px-2 py-1 rounded">
          Cost: {cost}
        </span>
        <span className="bg-slate-700/60 text-slate-400 px-2 py-1 rounded">
          Venue: {venue}
        </span>
      </div>
    </div>
  )
}
