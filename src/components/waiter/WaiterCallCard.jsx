import { HandCoins, Bell } from 'lucide-react'
import { formatCurrency, timeAgo } from '../../utils/format'
import { PrimaryButton } from '../common/Ui'

export default function WaiterCallCard({ call, onConfirm, t }) {
  const isPayment = call.orderId && call.amountDue > 0

  return (
    <div className="ticket flex flex-col gap-3 p-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
          {isPayment ? <HandCoins size={18} className="text-mango-600" /> : <Bell size={18} className="text-chili-500" />}
          {t('common.table')} {call.tableNumber}
        </span>
        <span className="text-xs text-slate-400">{t('waiter.tableCalledAt', { time: timeAgo(call.requestedAt, t) })}</span>
      </div>

      {isPayment ? (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">{t('waiter.amountDue')}</span>
            <span className="font-mono font-semibold text-ink">{formatCurrency(call.amountDue)}</span>
          </div>
          <p className="text-xs text-slate-400">{t('waiter.cashOrCard')}</p>
        </>
      ) : (
        <p className="text-sm text-slate-500">Customer requested assistance.</p>
      )}

      <PrimaryButton className="w-full py-2.5 text-sm" onClick={() => onConfirm(call.id)}>
        {t('waiter.confirmPayment')}
      </PrimaryButton>
    </div>
  )
}
