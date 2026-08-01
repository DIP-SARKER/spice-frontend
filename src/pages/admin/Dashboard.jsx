import { useEffect, useState } from 'react'
import { Wallet, ClipboardList, TrendingUp, Grid3x3 } from 'lucide-react'
import { reportApi, orderApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency, timeAgo } from '../../utils/format'
import { Badge, Loader } from '../../components/common/Ui'
import { statusLabel, statusTone } from '../../utils/orderStatus'
import StatCard from '../../components/admin/StatCard'

export default function Dashboard() {
  const { t } = useTranslation()
  const [summary, setSummary] = useState(null)
  const [orders, setOrders] = useState([])

  useEffect(() => {
    reportApi.getSummary().then(setSummary)
    orderApi.getOrders().then((data) => setOrders(data.slice(0, 6)))
  }, [])

  if (!summary) return <Loader label={t('common.loading')} />

  const maxRevenue = Math.max(...summary.weeklyRevenue.map((d) => d.revenue))

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink">{t('admin.dashboardTitle')}</h1>
      <p className="mb-6 text-sm text-slate-500">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label={t('admin.revenueToday')} value={formatCurrency(summary.revenueToday)} icon={Wallet} tone="mango" />
        <StatCard label={t('admin.ordersToday')} value={summary.ordersToday} icon={ClipboardList} />
        <StatCard label={t('admin.avgOrderValue')} value={formatCurrency(summary.avgOrderValue)} icon={TrendingUp} />
        <StatCard label={t('admin.activeTablesNow')} value={summary.activeTables} icon={Grid3x3} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card lg:col-span-2">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Revenue this week</h2>
          <div className="flex h-44 items-end gap-3">
            {summary.weeklyRevenue.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-36 w-full items-end overflow-hidden rounded-lg bg-paper-dim">
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-mango-600 to-mango-400"
                    style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">{t('admin.topDishes')}</h2>
          <ul className="space-y-3">
            {summary.topDishes.map((dish, i) => (
              <li key={dish.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-sm text-ink">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-mango-300">
                    {i + 1}
                  </span>
                  {dish.name}
                </span>
                <span className="font-mono text-sm font-semibold text-slate-500">{dish.orders}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-ink/10 bg-paper p-5 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold text-ink">{t('admin.recentOrders')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="pb-2 font-semibold">{t('order.orderNumber')}</th>
                <th className="pb-2 font-semibold">{t('common.table')}</th>
                <th className="pb-2 font-semibold">{t('common.total')}</th>
                <th className="pb-2 font-semibold">{t('common.status')}</th>
                <th className="pb-2 font-semibold">Placed</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-ink/5 last:border-0">
                  <td className="py-2.5 font-mono text-ink">#{o.id.split('-')[1]}</td>
                  <td className="py-2.5">{o.tableNumber}</td>
                  <td className="py-2.5 font-mono">
                    {formatCurrency(o.items.reduce((s, i) => s + i.price * i.quantity, 0))}
                  </td>
                  <td className="py-2.5">
                    <Badge tone={statusTone(o.status)}>{statusLabel(o.status, t)}</Badge>
                  </td>
                  <td className="py-2.5 text-slate-500">{timeAgo(o.createdAt, t)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
