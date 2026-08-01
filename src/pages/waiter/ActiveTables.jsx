import { useEffect, useState } from 'react'
import { Users } from 'lucide-react'
import { tableApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader, Badge } from '../../components/common/Ui'

const STATUS_TONE = { occupied: 'chili', free: 'basil', reserved: 'mango' }

export default function ActiveTables() {
  const { t } = useTranslation()
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    tableApi.getTables().then((data) => {
      setTables(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <h1 className="mb-5 font-display text-2xl font-semibold text-ink">{t('nav.activeTables')}</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tables.map((table) => (
          <div key={table.id} className="ticket flex flex-col gap-2 p-4">
            <span className="font-mono text-lg font-semibold text-ink">#{table.number}</span>
            <p className="text-xs text-slate-500">{table.zone}</p>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Users size={12} /> {table.seats}
            </div>
            <Badge tone={STATUS_TONE[table.status]} className="w-fit capitalize">
              {table.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
