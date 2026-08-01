import { useEffect, useState } from 'react'
import { BellRing, Grid3x3, CheckCircle2 } from 'lucide-react'
import { waiterApi, tableApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader } from '../../components/common/Ui'
import StatCard from '../../components/admin/StatCard'
import WaiterCallCard from '../../components/waiter/WaiterCallCard'

export default function WaiterDashboard() {
  const { t } = useTranslation()
  const [calls, setCalls] = useState([])
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)

  function load() {
    Promise.all([waiterApi.getPendingCalls(), tableApi.getTables()]).then(([c, tb]) => {
      setCalls(c)
      setTables(tb)
      setLoading(false)
    })
  }

  useEffect(() => {
    load()
    const interval = setInterval(load, 5000)
    return () => clearInterval(interval)
  }, [])

  async function handleConfirm(callId) {
    await waiterApi.confirmPayment(callId)
    load()
  }

  if (loading) return <Loader label={t('common.loading')} />

  const occupied = tables.filter((tb) => tb.status === 'occupied').length

  return (
    <div>
      <h1 className="mb-5 font-display text-2xl font-semibold text-ink">{t('waiter.title')}</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard label={t('nav.paymentRequests')} value={calls.length} icon={BellRing} tone="mango" />
        <StatCard label={t('nav.activeTables')} value={occupied} icon={Grid3x3} />
        <StatCard label={t('waiter.confirmed')} value="—" icon={CheckCircle2} />
      </div>

      <h2 className="mb-3 mt-6 font-display text-lg font-semibold text-ink">{t('waiter.pendingRequests')}</h2>
      {calls.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-ink/15 bg-paper-dim/50 px-6 py-10 text-center text-sm text-slate-500">
          {t('waiter.noPending')}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {calls.map((call) => (
            <WaiterCallCard key={call.id} call={call} onConfirm={handleConfirm} t={t} />
          ))}
        </div>
      )}
    </div>
  )
}
