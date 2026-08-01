import { useEffect, useState } from 'react'
import { waiterApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader } from '../../components/common/Ui'
import WaiterCallCard from '../../components/waiter/WaiterCallCard'

export default function PaymentRequests() {
  const { t } = useTranslation()
  const [calls, setCalls] = useState([])
  const [loading, setLoading] = useState(true)

  function load() {
    waiterApi.getPendingCalls().then((data) => {
      setCalls(data)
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

  return (
    <div>
      <h1 className="mb-5 font-display text-2xl font-semibold text-ink">{t('nav.paymentRequests')}</h1>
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
