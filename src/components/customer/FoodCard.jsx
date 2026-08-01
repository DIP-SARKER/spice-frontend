import { Plus, Flame, Leaf, Star } from 'lucide-react'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency } from '../../utils/format'

const TAG_ICON = { spicy: Flame, veg: Leaf, popular: Star }

export default function FoodCard({ item, onOpen, onQuickAdd }) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      disabled={!item.available}
      className="group flex w-full items-center gap-3 rounded-2xl border border-ink/10 bg-paper p-2.5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft disabled:opacity-50 disabled:hover:translate-y-0"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-paper-dim">
        <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        {!item.available && (
          <span className="absolute inset-0 flex items-center justify-center bg-ink/60 text-[10px] font-semibold uppercase tracking-wide text-paper">
            {t('menu.outOfStock')}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-0.5 flex flex-wrap items-center gap-1">
          {item.tags?.map((tag) => {
            const Icon = TAG_ICON[tag]
            return (
              <span
                key={tag}
                className="inline-flex items-center gap-0.5 rounded-full bg-mango-50 px-1.5 py-0.5 text-[10px] font-semibold text-mango-700"
              >
                {Icon && <Icon size={9} strokeWidth={2.5} />}
                {t(`menu.${tag}`)}
              </span>
            )
          })}
        </div>
        <p className="truncate font-display text-[15px] font-semibold text-ink">{item.name}</p>
        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{item.description}</p>
        <p className="mt-1 font-mono text-sm font-semibold text-ink">{formatCurrency(item.price)}</p>
      </div>

      {item.available && (
        <span
          role="button"
          tabIndex={-1}
          onClick={(e) => {
            e.stopPropagation()
            onQuickAdd(item)
          }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-mango-300 transition-transform group-hover:scale-105 active:scale-95"
          aria-label={t('menu.addToCart')}
        >
          <Plus size={17} strokeWidth={2.5} />
        </span>
      )}
    </button>
  )
}
