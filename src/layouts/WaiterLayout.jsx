import { LayoutDashboard, BellRing, Grid3x3 } from 'lucide-react'
import DashboardLayout from './DashboardLayout'
import { useTranslation } from '../i18n/LanguageContext'

export default function WaiterLayout() {
  const { t } = useTranslation()
  const navItems = [
    { to: '/waiter', end: true, label: t('nav.dashboard'), icon: LayoutDashboard },
    { to: '/waiter/requests', label: t('nav.paymentRequests'), icon: BellRing },
    { to: '/waiter/tables', label: t('nav.activeTables'), icon: Grid3x3 },
  ]
  return <DashboardLayout navItems={navItems} roleLabel={t('role.waiter')} />
}
