import { ArrowRight } from 'lucide-react'
import { timeAgo } from '../../utils/format'
import { PrimaryButton } from '../common/Ui'

export default function KitchenOrderCard({ order, nextLabel, onAdvance, t }) {
  return (
    <div className="ticket flex flex-col gap-2.5 p-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-semibold text-ink">#{order.id.split('-')[1]}</span>
        <span className="rounded-full bg-paper-dim px-2.5 py-0.5 text-xs font-semibold text-slate-500">
          {t('common.table')} {order.tableNumber}
        </span>
      </div>
      <ul className="space-y-1 text-sm">
        {order.items.map((item, i) => (
          <li key={i} className="flex justify-between gap-2">
            <span className="text-ink">
              {item.quantity}× {item.name}
            </span>
          </li>
        ))}
      </ul>
      {order.items.some((i) => i.notes) && (
        <ul className="space-y-0.5">
          {order.items.filter((i) => i.notes).map((i, idx) => (
            <li key={idx} className="text-xs italic text-mango-700">
              {i.name}: "{i.notes}"
            </li>
          ))}
        </ul>
      )}
      {order.notes && <p className="text-xs italic text-slate-500">Order note: "{order.notes}"</p>}
      <div className="ticket-perforation flex items-center justify-between pt-2.5">
        <span className="text-xs text-slate-400">{t('kitchen.timeSincePlaced', { time: timeAgo(order.createdAt, t) })}</span>
        {nextLabel && (
          <PrimaryButton className="py-1.5 px-3.5 text-xs" onClick={() => onAdvance(order.id)}>
            {nextLabel} <ArrowRight size={13} />
          </PrimaryButton>
        )}
      </div>
    </div>
  )
}
