import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { reportApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency } from '../../utils/format'
import { Loader, GhostButton } from '../../components/common/Ui'
import StatCard from '../../components/admin/StatCard'
import { Wallet, ClipboardList, TrendingUp } from 'lucide-react'

export default function Reports() {
  const { t } = useTranslation()
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    reportApi.getSummary().then(setSummary)
  }, [])

  if (!summary) return <Loader label={t('common.loading')} />

  const maxRevenue = Math.max(...summary.weeklyRevenue.map((d) => d.revenue))
  const maxDish = Math.max(...summary.topDishes.map((d) => d.orders))

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-ink">{t('nav.reports')}</h1>
        <GhostButton onClick={() => window.print()}>
          <Download size={16} /> {t('admin.generateReport')}
        </GhostButton>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label={t('admin.revenueToday')} value={formatCurrency(summary.revenueToday)} icon={Wallet} tone="mango" />
        <StatCard label={t('admin.ordersToday')} value={summary.ordersToday} icon={ClipboardList} />
        <StatCard label={t('admin.avgOrderValue')} value={formatCurrency(summary.avgOrderValue)} icon={TrendingUp} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Weekly revenue</h2>
          <ul className="space-y-2.5">
            {summary.weeklyRevenue.map((d) => (
              <li key={d.day} className="flex items-center gap-3">
                <span className="w-9 shrink-0 text-xs font-semibold text-slate-500">{d.day}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-dim">
                  <div className="h-full rounded-full bg-mango-500" style={{ width: `${(d.revenue / maxRevenue) * 100}%` }} />
                </div>
                <span className="w-20 shrink-0 text-right font-mono text-xs text-slate-500">{formatCurrency(d.revenue)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">{t('admin.topDishes')}</h2>
          <ul className="space-y-2.5">
            {summary.topDishes.map((dish) => (
              <li key={dish.name} className="flex items-center gap-3">
                <span className="w-32 shrink-0 truncate text-sm text-ink">{dish.name}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-dim">
                  <div className="h-full rounded-full bg-basil-500" style={{ width: `${(dish.orders / maxDish) * 100}%` }} />
                </div>
                <span className="w-8 shrink-0 text-right font-mono text-xs text-slate-500">{dish.orders}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
