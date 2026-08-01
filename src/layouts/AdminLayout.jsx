import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  Grid3x3,
  QrCode,
  ClipboardList,
  Wallet,
  Users,
  BarChart3,
  Settings as SettingsIcon,
} from 'lucide-react'
import DashboardLayout from './DashboardLayout'
import { useTranslation } from '../i18n/LanguageContext'

export default function AdminLayout() {
  const { t } = useTranslation()
  const navItems = [
    { to: '/admin', end: true, label: t('nav.dashboard'), icon: LayoutDashboard },
    { to: '/admin/categories', label: t('nav.categories'), icon: Tags },
    { to: '/admin/menu', label: t('nav.menuItems'), icon: UtensilsCrossed },
    { to: '/admin/tables', label: t('nav.tables'), icon: Grid3x3 },
    { to: '/admin/qr', label: t('nav.qr'), icon: QrCode },
    { to: '/admin/orders', label: t('nav.orders'), icon: ClipboardList },
    { to: '/admin/payments', label: t('nav.payments'), icon: Wallet },
    { to: '/admin/staff', label: t('nav.staff'), icon: Users },
    { to: '/admin/reports', label: t('nav.reports'), icon: BarChart3 },
    { to: '/admin/settings', label: t('nav.settings'), icon: SettingsIcon },
  ]
  return <DashboardLayout navItems={navItems} roleLabel={t('role.admin')} />
}
