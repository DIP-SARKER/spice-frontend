import { useEffect, useState } from 'react'
import { Plus, Trash2, Pencil } from 'lucide-react'
import toast from 'react-hot-toast'
import { menuApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatCurrency } from '../../utils/format'
import { Loader, PrimaryButton, Badge } from '../../components/common/Ui'
import Modal from '../../components/common/Modal'

const emptyForm = { name: '', description: '', price: '', categoryId: '', image: '', available: true }

export default function MenuItems() {
  const { t } = useTranslation()
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  function load() {
    Promise.all([menuApi.getMenu(), menuApi.getCategories()]).then(([menu, cats]) => {
      setItems(menu.items)
      setCategories(cats)
      setLoading(false)
    })
  }

  useEffect(load, [])

  function openCreate() {
    setEditingId(null)
    setForm({ ...emptyForm, categoryId: categories[0]?.id ?? '' })
    setModalOpen(true)
  }

  function openEdit(item) {
    setEditingId(item.id)
    setForm({ ...item, price: String(item.price) })
    setModalOpen(true)
  }

  async function handleSubmit() {
    if (!form.name.trim() || !form.price) return
    const payload = {
      ...form,
      price: Number(form.price),
      image: form.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
    }
    if (editingId) {
      await menuApi.updateItem(editingId, payload)
    } else {
      await menuApi.createItem(payload)
    }
    toast.success(t('common.saved'))
    setModalOpen(false)
    load()
  }

  async function handleDelete(id) {
    await menuApi.deleteItem(id)
    load()
  }

  async function toggleAvailability(item) {
    await menuApi.updateItem(item.id, { available: !item.available })
    load()
  }

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">{t('nav.menuItems')}</h1>
        <PrimaryButton onClick={openCreate}>
          <Plus size={16} /> {t('admin.addMenuItem')}
        </PrimaryButton>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-paper shadow-card">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-ink/10 bg-paper-dim/60 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="px-4 py-3 font-semibold">{t('admin.name')}</th>
              <th className="px-4 py-3 font-semibold">{t('admin.category')}</th>
              <th className="px-4 py-3 font-semibold">{t('admin.price')}</th>
              <th className="px-4 py-3 font-semibold">{t('admin.availability')}</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-ink/5 last:border-0 hover:bg-paper-dim/30">
                <td className="flex items-center gap-3 px-4 py-3">
                  <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                  <span className="font-medium text-ink">{item.name}</span>
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {categories.find((c) => c.id === item.categoryId)?.name ?? '—'}
                </td>
                <td className="px-4 py-3 font-mono">{formatCurrency(item.price)}</td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleAvailability(item)}>
                    <Badge tone={item.available ? 'basil' : 'chili'}>
                      {item.available ? t('admin.available') : t('admin.unavailable')}
                    </Badge>
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => openEdit(item)} className="text-slate-400 hover:text-ink" aria-label="edit">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="text-slate-400 hover:text-chili-500" aria-label="delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? t('common.edit') : t('admin.addMenuItem')}>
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
            <label className="mb-1 block text-xs font-semibold text-slate-500">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={2}
              className="w-full resize-none rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.price')}</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.category')}</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Image URL</label>
            <input
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
              placeholder="https://…"
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
          <PrimaryButton className="w-full" onClick={handleSubmit}>
            {t('common.save')}
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  )
}
