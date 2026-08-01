import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ChefHat, Menu, X, LogOut, ArrowLeftRight } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import LanguageSwitcher from '../components/common/LanguageSwitcher'

export default function DashboardLayout({ navItems, roleLabel }) {
  const { t } = useTranslation()
  const { session, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/start')
  }

  return (
    <div className="flex min-h-screen bg-paper-dim">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-ink text-paper transition-transform md:static md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mango-500 text-ink">
              <ChefHat size={18} strokeWidth={2.25} />
            </span>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold">Mesho</p>
              <p className="text-[11px] uppercase tracking-widest text-mango-300">{roleLabel}</p>
            </div>
          </div>
          <button className="text-paper/70 md:hidden" onClick={() => setMobileOpen(false)} aria-label="close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-mango-500 text-ink' : 'text-paper/75 hover:bg-white/5 hover:text-paper'
                }`
              }
            >
              <item.icon size={17} strokeWidth={2.25} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-1 border-t border-white/10 px-3 py-3">
          <button
            onClick={() => navigate('/start')}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-paper/75 hover:bg-white/5 hover:text-paper"
          >
            <ArrowLeftRight size={17} strokeWidth={2.25} />
            {t('nav.switchRole')}
          </button>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-paper/75 hover:bg-white/5 hover:text-paper"
          >
            <LogOut size={17} strokeWidth={2.25} />
            {t('nav.logout')}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-ink/50 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex min-h-screen flex-1 flex-col md:pl-0">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-ink/10 bg-paper/90 px-4 py-3 backdrop-blur md:px-8">
          <button className="text-ink md:hidden" onClick={() => setMobileOpen(true)} aria-label="open menu">
            <Menu size={22} />
          </button>
          <span className="hidden font-display text-lg font-semibold text-ink md:block">{roleLabel}</span>
          <div className="flex items-center gap-3">
            {session && <span className="hidden text-sm font-medium text-slate-500 sm:block">{session.name}</span>}
            <LanguageSwitcher />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
