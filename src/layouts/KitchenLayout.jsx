import { ChefHat } from 'lucide-react'
import DashboardLayout from './DashboardLayout'
import { useTranslation } from '../i18n/LanguageContext'

export default function KitchenLayout() {
  const { t } = useTranslation()
  const navItems = [{ to: '/kitchen', end: true, label: t('kitchen.title'), icon: ChefHat }]
  return <DashboardLayout navItems={navItems} roleLabel={t('role.kitchen')} />
}
