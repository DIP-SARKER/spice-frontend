import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { menuApi } from '../../api/mockApi'
import { useTranslation } from '../../i18n/LanguageContext'
import { Loader, PrimaryButton } from '../../components/common/Ui'
import Modal from '../../components/common/Modal'

const EMOJI_CHOICES = ['🍽️', '🥗', '🍜', '🍢', '🍰', '🥤', '🍞', '🍛', '🍲', '🥟']

export default function Categories() {
  const { t } = useTranslation()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [name, setName] = useState('')
  const [icon, setIcon] = useState(EMOJI_CHOICES[0])

  function load() {
    menuApi.getCategories().then((data) => {
      setCategories(data)
      setLoading(false)
    })
  }

  useEffect(load, [])

  async function handleAdd() {
    if (!name.trim()) return
    await menuApi.createCategory({ name: name.trim(), icon })
    toast.success(t('common.saved'))
    setName('')
    setIcon(EMOJI_CHOICES[0])
    setModalOpen(false)
    load()
  }

  async function handleDelete(id) {
    await menuApi.deleteCategory(id)
    load()
  }

  if (loading) return <Loader label={t('common.loading')} />

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">{t('nav.categories')}</h1>
        <PrimaryButton onClick={() => setModalOpen(true)}>
          <Plus size={16} /> {t('admin.addCategory')}
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between rounded-2xl border border-ink/10 bg-paper p-4 shadow-card">
            <span className="flex items-center gap-2.5">
              <span className="text-2xl">{cat.icon}</span>
              <span className="font-medium text-ink">{cat.name}</span>
            </span>
            <button onClick={() => handleDelete(cat.id)} className="text-slate-400 hover:text-chili-500" aria-label="delete">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={t('admin.addCategory')}>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.name')}</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
              autoFocus
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-500">Icon</label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_CHOICES.map((e) => (
                <button
                  key={e}
                  onClick={() => setIcon(e)}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg ${
                    icon === e ? 'border-mango-500 bg-mango-50' : 'border-ink/15'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <PrimaryButton className="w-full" onClick={handleAdd}>
            {t('common.save')}
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  )
}
