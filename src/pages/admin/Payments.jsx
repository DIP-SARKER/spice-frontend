import { useEffect, useState } from 'react'
import { orderApi } from '../../api/mockApi'
import { PAYMENT_METHODS } from '../../data/dummyData'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency, timeAgo } from '../../utils/format'
import { Badge, Loader } from '../../components/common/Ui'

const PAID_STATUSES = ['kitchen_received', 'preparing', 'ready', 'served', 'completed']

export default function Payments() {
  const { t } = useTranslation()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderApi.getOrders().then((data) => {
      setOrders(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <Loader label={t('common.loading')} />

  const paidOrders = orders.filter((o) => PAID_STATUSES.includes(o.status))
  const totalCollected = paidOrders.reduce((s, o) => s + o.items.reduce((a, i) => a + i.price * i.quantity, 0), 0)

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink">{t('nav.payments')}</h1>
      <p className="mb-5 text-sm text-slate-500">{formatCurrency(totalCollected)} collected across {paidOrders.length} confirmed payments</p>

      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-paper shadow-card">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-ink/10 bg-paper-dim/60 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="px-4 py-3 font-semibold">{t('order.orderNumber')}</th>
              <th className="px-4 py-3 font-semibold">{t('common.table')}</th>
              <th className="px-4 py-3 font-semibold">Method</th>
              <th className="px-4 py-3 font-semibold">{t('common.total')}</th>
              <th className="px-4 py-3 font-semibold">When</th>
            </tr>
          </thead>
          <tbody>
            {paidOrders.map((order) => {
              const method = PAYMENT_METHODS.find((m) => m.id === order.paymentMethod)
              const total = order.items.reduce((s, i) => s + i.price * i.quantity, 0)
              return (
                <tr key={order.id} className="border-b border-ink/5 last:border-0">
                  <td className="px-4 py-3 font-mono text-ink">#{order.id.split('-')[1]}</td>
                  <td className="px-4 py-3">{order.tableNumber}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5">
                      {method?.logo} {method?.name}
                      <Badge tone={order.paymentType === 'online' ? 'basil' : 'mango'}>{order.paymentType}</Badge>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold">{formatCurrency(total)}</td>
                  <td className="px-4 py-3 text-slate-500">{timeAgo(order.createdAt, t)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
