import { useEffect, useState } from 'react'
import { orderApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader } from '../../components/common/Ui'
import KitchenOrderCard from '../../components/kitchen/KitchenOrderCard'

const COLUMNS = [
  { status: 'kitchen_received', next: 'preparing', titleKey: 'nav.newOrders', nextLabelKey: 'kitchen.markPreparing' },
  { status: 'preparing', next: 'ready', titleKey: 'nav.preparing', nextLabelKey: 'kitchen.markReady' },
  { status: 'ready', next: 'served', titleKey: 'nav.ready', nextLabelKey: 'kitchen.markServed' },
]

export default function KitchenDisplay() {
  const { t } = useTranslation()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  function load() {
    orderApi.getOrders({ statuses: ['kitchen_received', 'preparing', 'ready'] }).then((data) => {
      setOrders(data)
      setLoading(false)
    })
  }

  useEffect(() => {
    load()
    const interval = setInterval(load, 5000)
    return () => clearInterval(interval)
  }, [])

  async function handleAdvance(orderId, nextStatus) {
    await orderApi.updateStatus(orderId, nextStatus)
    load()
  }

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <h1 className="mb-5 font-display text-2xl font-semibold text-ink">{t('kitchen.title')}</h1>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {COLUMNS.map((col) => {
          const columnOrders = orders.filter((o) => o.status === col.status)
          return (
            <div key={col.status}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-ink">{t(col.titleKey)}</h2>
                <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-xs font-semibold text-mango-300">
                  {columnOrders.length}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {columnOrders.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-ink/15 bg-paper-dim/50 px-4 py-8 text-center text-sm text-slate-400">
                    {t('kitchen.noOrders')}
                  </p>
                ) : (
                  columnOrders.map((order) => (
                    <KitchenOrderCard
                      key={order.id}
                      order={order}
                      nextLabel={t(col.nextLabelKey)}
                      onAdvance={(id) => handleAdvance(id, col.next)}
                      t={t}
                    />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
