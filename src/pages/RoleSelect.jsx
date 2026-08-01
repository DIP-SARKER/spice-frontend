import { Link, useNavigate } from 'react-router-dom'
import { ChefHat, UtensilsCrossed, ShieldCheck, HandPlatter, CookingPot, ArrowLeft } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import LanguageSwitcher from '../components/common/LanguageSwitcher'

const ROLES = [
  { role: 'customer', icon: UtensilsCrossed, hintKey: 'role.customerHint', to: '/menu/table/5' },
  { role: 'admin', icon: ShieldCheck, hintKey: 'role.adminHint', to: '/admin' },
  { role: 'waiter', icon: HandPlatter, hintKey: 'role.waiterHint', to: '/waiter' },
  { role: 'kitchen', icon: CookingPot, hintKey: 'role.kitchenHint', to: '/kitchen' },
]

export default function RoleSelect() {
  const { t } = useTranslation()
  const { loginAs } = useAuth()
  const navigate = useNavigate()

  function handlePick(entry) {
    if (entry.role !== 'customer') loginAs(entry.role)
    navigate(entry.to)
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="mb-3 w-full max-w-lg">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-ink">
          <ArrowLeft size={15} /> Mesho.com
        </Link>
      </div>
      <div className="mb-8 flex w-full max-w-lg items-center justify-between">
        <span className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-mango-300">
            <ChefHat size={20} strokeWidth={2.25} />
          </span>
          <span className="font-display text-xl font-semibold text-ink">Mesho</span>
        </span>
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-lg text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">{t('role.pickTitle')}</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">{t('role.pickSubtitle')}</p>
      </div>

      <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
        {ROLES.map((entry) => (
          <button
            key={entry.role}
            onClick={() => handlePick(entry)}
            className="group flex flex-col items-start gap-3 rounded-2xl border border-ink/10 bg-paper p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-mango-500 hover:shadow-soft"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-mango-300 transition-colors group-hover:bg-mango-500 group-hover:text-ink">
              <entry.icon size={20} strokeWidth={2.25} />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold text-ink">{t(`role.${entry.role}`)}</span>
              <span className="mt-0.5 block text-xs text-slate-500">{t(entry.hintKey)}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
