import { useEffect, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Download } from 'lucide-react'
import { tableApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader, GhostButton } from '../../components/common/Ui'

function QrCard({ table, t }) {
  const ref = useRef(null)
  const fullUrl = `${window.location.origin}${table.qrUrl}`

  function download() {
    const svg = ref.current.querySelector('svg')
    const serializer = new XMLSerializer()
    const svgStr = serializer.serializeToString(svg)
    const blob = new Blob([svgStr], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `table-${table.number}-qr.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-paper p-5 text-center shadow-card">
      <span className="font-mono text-sm font-semibold text-mango-700">
        {t('common.table')} #{table.number}
      </span>
      <div ref={ref} className="rounded-xl border border-ink/10 bg-white p-3">
        <QRCodeSVG value={fullUrl} size={140} fgColor="#211B15" level="M" />
      </div>
      <p className="max-w-[180px] truncate font-mono text-[11px] text-slate-400">{table.qrUrl}</p>
      <GhostButton className="w-full py-2 text-xs" onClick={download}>
        <Download size={14} /> {t('admin.downloadQr')}
      </GhostButton>
    </div>
  )
}

export default function QRGenerator() {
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
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink">{t('nav.qr')}</h1>
      <p className="mb-5 text-sm text-slate-500">
        Each code opens the digital menu pre-filled with the table number — print and place one per table.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tables.map((table) => (
          <QrCard key={table.id} table={table} t={t} />
        ))}
      </div>
    </div>
  )
}
