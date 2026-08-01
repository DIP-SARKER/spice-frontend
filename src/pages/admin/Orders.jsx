import { useEffect, useState } from 'react'
import { orderApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency, timeAgo } from '../../utils/format'
import { Badge, Loader, EmptyState } from '../../components/common/Ui'
import { STATUS_META, statusLabel, statusTone } from '../../utils/orderStatus'

const FILTERS = ['all', ...Object.keys(STATUS_META).filter((s) => s !== 'cart')]

export default function Orders() {
  const { t } = useTranslation()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  function load() {
    orderApi.getOrders(filter === 'all' ? {} : { status: filter }).then((data) => {
      setOrders(data)
      setLoading(false)
    })
  }

  useEffect(load, [filter])

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <h1 className="mb-4 font-display text-2xl font-semibold text-ink">{t('nav.orders')}</h1>

      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              filter === f ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-paper text-ink hover:bg-ink/5'
            }`}
          >
            {f === 'all' ? t('common.viewAll') : statusLabel(f, t)}
          </button>
        ))}
      </div>

      {orders.length === 0 ? (
        <EmptyState icon="🧾" title={t('common.noResults')} />
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => {
            const total = order.items.reduce((s, i) => s + i.price * i.quantity, 0)
            return (
              <div key={order.id} className="rounded-2xl border border-ink/10 bg-paper p-4 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-ink">#{order.id.split('-')[1]}</span>
                    <span className="rounded-full bg-paper-dim px-2.5 py-1 text-xs font-semibold text-slate-500">
                      {t('common.table')} {order.tableNumber}
                    </span>
                    <Badge tone={statusTone(order.status)}>{statusLabel(order.status, t)}</Badge>
                  </div>
                  <span className="text-xs text-slate-400">{timeAgo(order.createdAt, t)}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <p className="text-slate-500">
                    {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </p>
                  <span className="font-mono font-semibold text-ink">{formatCurrency(total)}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
