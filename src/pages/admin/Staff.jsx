import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { staffApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader, PrimaryButton, Badge } from '../../components/common/Ui'
import Modal from '../../components/common/Modal'

const ROLE_TONE = { admin: 'mango', waiter: 'basil', kitchen: 'chili' }

export default function Staff() {
  const { t } = useTranslation()
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'waiter' })

  function load() {
    staffApi.getStaff().then((data) => {
      setStaff(data)
      setLoading(false)
    })
  }
  useEffect(load, [])

  async function handleAdd() {
    if (!form.name.trim() || !form.email.trim()) return
    await staffApi.createStaff(form)
    toast.success(t('common.saved'))
    setForm({ name: '', email: '', role: 'waiter' })
    setModalOpen(false)
    load()
  }

  async function handleDelete(id) {
    await staffApi.deleteStaff(id)
    load()
  }

  async function toggleActive(member) {
    await staffApi.updateStaff(member.id, { active: !member.active })
    load()
  }

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">{t('nav.staff')}</h1>
        <PrimaryButton onClick={() => setModalOpen(true)}>
          <Plus size={16} /> {t('admin.addStaff')}
        </PrimaryButton>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-paper shadow-card">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-ink/10 bg-paper-dim/60 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="px-4 py-3 font-semibold">{t('admin.name')}</th>
              <th className="px-4 py-3 font-semibold">{t('admin.email')}</th>
              <th className="px-4 py-3 font-semibold">{t('admin.role')}</th>
              <th className="px-4 py-3 font-semibold">{t('admin.availability')}</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member.id} className="border-b border-ink/5 last:border-0">
                <td className="px-4 py-3 font-medium text-ink">{member.name}</td>
                <td className="px-4 py-3 text-slate-500">{member.email}</td>
                <td className="px-4 py-3">
                  <Badge tone={ROLE_TONE[member.role]} className="capitalize">
                    {t(`role.${member.role}`)}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleActive(member)}>
                    <Badge tone={member.active ? 'basil' : 'chili'}>
                      {member.active ? t('admin.available') : t('admin.unavailable')}
                    </Badge>
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleDelete(member.id)} className="text-slate-400 hover:text-chili-500">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={t('admin.addStaff')}>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.name')}</label>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
              autoFocus
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.email')}</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.role')}</label>
            <select
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            >
              <option value="waiter">{t('role.waiter')}</option>
              <option value="kitchen">{t('role.kitchen')}</option>
              <option value="admin">{t('role.admin')}</option>
            </select>
          </div>
          <PrimaryButton className="w-full" onClick={handleAdd}>
            {t('common.save')}
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  )
}
