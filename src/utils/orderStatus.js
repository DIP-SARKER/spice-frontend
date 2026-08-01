// Central mapping from order status -> presentation. Keeps the ticket motif
// and colour language consistent across every dashboard.
export const STATUS_META = {
  cart: { key: 'cart', tone: 'slate' },
  waiting_payment: { key: 'waitingPayment', tone: 'chili' },
  payment_confirmed: { key: 'paymentConfirmed', tone: 'basil' },
  order_confirmed: { key: 'orderConfirmed', tone: 'basil' },
  kitchen_received: { key: 'kitchenReceived', tone: 'mango' },
  preparing: { key: 'preparing', tone: 'mango' },
  ready: { key: 'ready', tone: 'basil' },
  served: { key: 'served', tone: 'slate' },
  completed: { key: 'completed', tone: 'slate' },
  cancelled: { key: 'cancelled', tone: 'chili' },
}

export const TONE_CLASSES = {
  slate: 'bg-slate-50 text-slate-600 border-slate-400/30',
  chili: 'bg-chili-500/10 text-chili-600 border-chili-500/30',
  basil: 'bg-basil-500/10 text-basil-600 border-basil-500/30',
  mango: 'bg-mango-500/15 text-mango-700 border-mango-500/40',
}

export function statusLabel(status, t) {
  const meta = STATUS_META[status]
  if (!meta) return status
  return t(`order.${meta.key}`)
}

export function statusTone(status) {
  return STATUS_META[status]?.tone ?? 'slate'
}
