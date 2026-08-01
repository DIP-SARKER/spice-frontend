import { useEffect, useState } from 'react'
import { Plus, Trash2, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import { tableApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader, PrimaryButton, Badge } from '../../components/common/Ui'
import Modal from '../../components/common/Modal'

const STATUS_TONE = { occupied: 'chili', free: 'basil', reserved: 'mango' }

export default function Tables() {
  const { t } = useTranslation()
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [seats, setSeats] = useState('4')
  const [zone, setZone] = useState('Ground floor')

  function load() {
    tableApi.getTables().then((data) => {
      setTables(data)
      setLoading(false)
    })
  }
  useEffect(load, [])

  async function handleAdd() {
    await tableApi.createTable({ seats: Number(seats), zone })
    toast.success(t('common.saved'))
    setModalOpen(false)
    load()
  }

  async function handleDelete(id) {
    await tableApi.deleteTable(id)
    load()
  }

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">{t('nav.tables')}</h1>
        <PrimaryButton onClick={() => setModalOpen(true)}>
          <Plus size={16} /> {t('admin.addTable')}
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tables.map((table) => (
          <div key={table.id} className="ticket flex flex-col gap-2 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-lg font-semibold text-ink">#{table.number}</span>
              <button onClick={() => handleDelete(table.id)} className="text-slate-400 hover:text-chili-500">
                <Trash2 size={14} />
              </button>
            </div>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={t('admin.addTable')}>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.capacity')}</label>
            <input
              type="number"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Zone</label>
            <input
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
          <PrimaryButton className="w-full" onClick={handleAdd}>
            {t('common.save')}
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  )
}
