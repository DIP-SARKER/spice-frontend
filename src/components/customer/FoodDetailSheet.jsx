import { useEffect, useState } from 'react'
import { X, Minus, Plus, Flame, Leaf, Star } from 'lucide-react'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency } from '../../utils/format'
import { PrimaryButton } from '../common/Ui'

const TAG_ICON = { spicy: Flame, veg: Leaf, popular: Star }

export default function FoodDetailSheet({ item, onClose, onAdd }) {
  const { t } = useTranslation()
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    setQuantity(1)
    setNotes('')
    document.body.style.overflow = item ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [item])

  if (!item) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm md:items-center" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-up max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-paper shadow-lift md:rounded-3xl"
      >
        <div className="relative h-52 w-full overflow-hidden md:rounded-t-3xl">
          <img src={item.image} alt="" className="h-full w-full object-cover" />
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 text-ink shadow-card"
          >
            <X size={17} />
          </button>
        </div>

        <div className="px-5 pb-6 pt-4">
          <div className="mb-1.5 flex flex-wrap gap-1.5">
            {item.tags?.map((tag) => {
              const Icon = TAG_ICON[tag]
              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-mango-50 px-2 py-1 text-[11px] font-semibold text-mango-700"
                >
                  {Icon && <Icon size={11} strokeWidth={2.5} />}
                  {t(`menu.${tag}`)}
                </span>
              )
            })}
          </div>

          <h2 className="font-display text-2xl font-semibold text-ink">{item.name}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{item.description}</p>
          <p className="mt-3 font-mono text-lg font-semibold text-ink">{formatCurrency(item.price)}</p>

          <div className="mt-5">
            <label className="mb-1.5 block text-sm font-semibold text-ink" htmlFor="item-notes">
              {t('menu.itemNotes')} <span className="font-normal text-slate-400">({t('common.optional')})</span>
            </label>
            <textarea
              id="item-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('menu.itemNotesPlaceholder')}
              rows={2}
              className="w-full resize-none rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-mango-500"
            />
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">{t('menu.quantity')}</span>
            <div className="flex items-center gap-3 rounded-full border border-ink/15 px-1 py-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="decrease"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-ink/5"
              >
                <Minus size={15} />
              </button>
              <span className="w-6 text-center font-mono font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="increase"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-ink/5"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <PrimaryButton
            className="mt-6 w-full py-3.5"
            onClick={() => {
              onAdd(item, quantity, notes.trim())
              onClose()
            }}
          >
            {t('menu.addToCart')} · {formatCurrency(item.price * quantity)}
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}
