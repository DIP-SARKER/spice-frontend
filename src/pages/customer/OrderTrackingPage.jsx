import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Check, Clock, ArrowLeft } from 'lucide-react'
import { orderApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency, formatClock } from '../../utils/format'
import { Loader, GhostButton } from '../../components/common/Ui'

const TRACK_STATUSES = [
  'waiting_payment',
  'payment_confirmed',
  'kitchen_received',
  'preparing',
  'ready',
  'served',
]

export default function OrderTrackingPage() {
  const { table, orderId } = useParams()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    async function fetchOrder() {
      const data = await orderApi.getOrder(orderId)
      if (!alive) return
      setOrder(data)
      setLoading(false)
    }
    fetchOrder()
    // Polling stands in for Laravel Reverb / Echo broadcasting order.status.updated
    const interval = setInterval(fetchOrder, 4000)
    return () => {
      alive = false
      clearInterval(interval)
    }
  }, [orderId])

  if (loading) return <Loader label={t('common.loading')} />
  if (!order) return <p className="text-center text-slate-500">Order not found.</p>

  const currentIndex = TRACK_STATUSES.indexOf(order.status)
  const total = order.items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <div>
      <button
        onClick={() => navigate(`/menu/table/${table}`)}
        className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-ink"
      >
        <ArrowLeft size={16} /> {t('menu.welcomeTable', { table }).replace('You\'re ordering for ', '')}
      </button>

      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            {t('order.orderNumber')} #{order.id.split('-')[1]}
          </p>
          <p className="text-sm text-slate-500">{t('order.placedAt', { time: formatClock(order.createdAt) })}</p>
        </div>
        <span className="animate-pulse-ring flex h-3 w-3 rounded-full bg-chili-500" />
      </div>

      <div className="ticket p-5">
        <ol className="relative space-y-5 pl-1">
          {TRACK_STATUSES.map((status, index) => {
            const done = index <= currentIndex
            const isCurrent = index === currentIndex
            return (
              <li key={status} className="relative flex gap-3.5 pl-1">
                {index < TRACK_STATUSES.length - 1 && (
                  <span
                    className={`absolute left-[15px] top-7 h-full w-0.5 ${done ? 'bg-basil-500' : 'bg-ink/10'}`}
                  />
                )}
                <span
                  className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                    done
                      ? 'border-basil-500 bg-basil-500 text-white'
                      : 'border-ink/15 bg-paper text-slate-300'
                  }`}
                >
                  {done ? <Check size={15} strokeWidth={3} /> : <Clock size={14} />}
                </span>
                <div className="pt-1">
                  <p className={`text-sm font-semibold ${done ? 'text-ink' : 'text-slate-400'}`}>
                    {t(`order.${toCamel(status)}`)}
                  </p>
                  {isCurrent && status === 'waiting_payment' && order.paymentType === 'offline' && (
                    <p className="mt-0.5 text-xs text-mango-700">{t('order.waiterOnTheWay')}</p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="ticket mt-4 p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{t('cart.title')}</p>
        <ul className="space-y-1.5">
          {order.items.map((item, i) => (
            <li key={i} className="flex justify-between text-sm">
              <span className="text-ink">
                {item.quantity} × {item.name}
              </span>
              <span className="font-mono text-slate-600">{formatCurrency(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="ticket-perforation mt-3 flex justify-between pt-3">
          <span className="font-semibold text-ink">{t('common.total')}</span>
          <span className="font-mono font-semibold text-ink">{formatCurrency(total)}</span>
        </div>
      </div>

      <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">{t('order.neverSentToKitchen')}</p>

      <GhostButton className="mt-5 w-full" onClick={() => navigate(`/menu/table/${table}`)}>
        {t('cart.browseMenu')}
      </GhostButton>
    </div>
  )
}

function toCamel(status) {
  return status.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
}
