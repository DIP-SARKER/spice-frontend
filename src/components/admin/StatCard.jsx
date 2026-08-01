export default function StatCard({ label, value, icon: Icon, tone = 'ink' }) {
  const toneClasses = {
    ink: 'bg-ink text-paper',
    mango: 'bg-mango-500 text-ink',
  }
  return (
    <div className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        {Icon && (
          <span className={`flex h-8 w-8 items-center justify-center rounded-full ${toneClasses[tone]}`}>
            <Icon size={15} strokeWidth={2.25} />
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-2xl font-semibold text-ink">{value}</p>
    </div>
  )
}
