import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import toast from 'react-hot-toast'
import { menuApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { useCart } from '../../context/CartContext'
import CategoryTabs from '../../components/customer/CategoryTabs'
import FoodCard from '../../components/customer/FoodCard'
import FoodDetailSheet from '../../components/customer/FoodDetailSheet'
import { Loader, EmptyState } from '../../components/common/Ui'

export default function MenuPage() {
  const { table } = useParams()
  const { t } = useTranslation()
  const { addItem } = useCart()

  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])
  const [items, setItems] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [openItem, setOpenItem] = useState(null)

  useEffect(() => {
    let alive = true
    menuApi.getMenu({ tableNumber: table }).then((res) => {
      if (!alive) return
      setCategories(res.categories.sort((a, b) => a.sortOrder - b.sortOrder))
      setItems(res.items)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [table])

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory
      const matchesQuery =
        !query.trim() ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [items, activeCategory, query])

  function handleQuickAdd(item) {
    addItem(item, 1, '')
    toast.success(`${t('menu.added')}: ${item.name}`)
  }

  function handleAddFromSheet(item, quantity, notes) {
    addItem(item, quantity, notes)
    toast.success(`${t('menu.added')}: ${item.name}`)
  }

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <div className="mb-5 rounded-2xl bg-ink px-4 py-3 text-paper">
        <p className="font-mono text-xs uppercase tracking-widest text-mango-300">
          {t('common.table')} {table}
        </p>
        <p className="font-display text-lg font-medium">{t('menu.welcomeTable', { table })}</p>
      </div>

      <div className="relative mb-4">
        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('menu.searchPlaceholder')}
          className="w-full rounded-full border border-ink/15 bg-paper py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-mango-500"
        />
      </div>

      <div className="mb-5">
        <CategoryTabs
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
          allLabel={t('common.viewAll')}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="🍽️" title={t('common.noResults')} hint={t('menu.emptyCategory')} />
      ) : (
        <div className="flex flex-col gap-2.5">
          {filtered.map((item) => (
            <FoodCard key={item.id} item={item} onOpen={setOpenItem} onQuickAdd={handleQuickAdd} />
          ))}
        </div>
      )}

      <FoodDetailSheet item={openItem} onClose={() => setOpenItem(null)} onAdd={handleAddFromSheet} />
    </div>
  )
}
