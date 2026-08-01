import { useNavigate, useParams } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react'
import { useTranslation } from '../../i18n/LanguageContext'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../utils/format'
import { PrimaryButton, EmptyState, GhostButton } from '../../components/common/Ui'

export default function CartPage() {
  const { table } = useParams()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { lines, subtotal, removeLine, updateQuantity } = useCart()

  return (
    <div>
      <button
        onClick={() => navigate(`/menu/table/${table}`)}
        className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-ink"
      >
        <ArrowLeft size={16} /> {t('common.back')}
      </button>

      <h1 className="mb-4 font-display text-2xl font-semibold text-ink">{t('cart.title')}</h1>

      {lines.length === 0 ? (
        <EmptyState
          icon="🛒"
          title={t('cart.empty')}
          hint={t('cart.emptyHint')}
          action={<GhostButton onClick={() => navigate(`/menu/table/${table}`)}>{t('cart.browseMenu')}</GhostButton>}
        />
      ) : (
        <>
          <div className="flex flex-col gap-3">
            {lines.map((line, index) => (
              <div key={`${line.id}-${index}`} className="ticket flex gap-3 p-3">
                <img src={line.image} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-[15px] font-semibold text-ink">{line.name}</p>
                    <button
                      onClick={() => removeLine(index)}
                      aria-label={t('cart.remove')}
                      className="shrink-0 text-slate-400 hover:text-chili-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  {line.notes && <p className="mt-0.5 text-xs italic text-slate-500">"{line.notes}"</p>}
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 rounded-full border border-ink/15 px-1 py-0.5">
                      <button
                        onClick={() => updateQuantity(index, line.quantity - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-ink/5"
                        aria-label="decrease"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-4 text-center font-mono text-sm font-semibold">{line.quantity}</span>
                      <button
                        onClick={() => updateQuantity(index, line.quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-ink/5"
                        aria-label="increase"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-mono text-sm font-semibold text-ink">
                      {formatCurrency(line.price * line.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ticket-perforation mt-5 flex items-center justify-between pt-4">
            <span className="font-semibold text-ink">{t('common.subtotal')}</span>
            <span className="font-mono text-lg font-semibold text-ink">{formatCurrency(subtotal)}</span>
          </div>

          <PrimaryButton className="mt-4 w-full py-3.5" onClick={() => navigate(`/menu/table/${table}/checkout`)}>
            {t('cart.goToCheckout')}
          </PrimaryButton>
        </>
      )}
    </div>
  )
}
