import { Outlet, useNavigate, useParams } from 'react-router-dom'
import { ShoppingBag, ChefHat } from 'lucide-react'
import { CartProvider, useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/LanguageContext'
import LanguageSwitcher from '../components/common/LanguageSwitcher'
import { formatCurrency } from '../utils/format'

function CartBar() {
  const { itemCount, subtotal } = useCart()
  const navigate = useNavigate()
  const { table } = useParams()
  const { t } = useTranslation()

  if (itemCount === 0) return null

  return (
    <button
      onClick={() => navigate(`/menu/table/${table}/cart`)}
      className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-paper shadow-lift animate-slide-up md:inset-x-auto md:left-1/2 md:w-full md:max-w-md md:-translate-x-1/2"
    >
      <span className="flex items-center gap-2.5">
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-mango-500 text-ink">
          <ShoppingBag size={16} strokeWidth={2.5} />
          <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-chili-500 text-[11px] font-bold text-white">
            {itemCount}
          </span>
        </span>
        <span className="font-semibold">{t('cart.goToCheckout')}</span>
      </span>
      <span className="font-mono text-sm font-semibold text-mango-300">{formatCurrency(subtotal)}</span>
    </button>
  )
}

function Header() {
  const { table } = useParams()
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-mango-300">
            <ChefHat size={18} strokeWidth={2.25} />
          </span>
          <div className="leading-tight">
            <p className="font-display text-base font-semibold text-ink">Mesho</p>
            {table && <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Table {table}</p>}
          </div>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  )
}

export default function CustomerLayout() {
  const { table } = useParams()
  const tableNumber = table ?? '0'

  return (
    <CartProvider tableNumber={tableNumber}>
      <div className="min-h-screen pb-28">
        <Header />
        <main className="mx-auto max-w-2xl px-4 py-5">
          <Outlet />
        </main>
        <CartBar />
      </div>
    </CartProvider>
  )
}
