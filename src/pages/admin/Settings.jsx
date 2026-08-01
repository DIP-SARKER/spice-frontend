import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { settingsApi } from '../../api/mockApi'
import { useTranslation, LANGUAGES } from '../../i18n/LanguageContext'
import { Loader, PrimaryButton } from '../../components/common/Ui'

export default function Settings() {
  const { t } = useTranslation()
  const [form, setForm] = useState(null)

  useEffect(() => {
    settingsApi.getSettings().then(setForm)
  }, [])

  async function handleSave() {
    await settingsApi.updateSettings(form)
    toast.success(t('common.saved'))
  }

  if (!form) return <Loader label={t('common.loading')} />

  return (
    <div className="max-w-xl">
      <h1 className="mb-5 font-display text-2xl font-semibold text-ink">{t('nav.settings')}</h1>

      <div className="space-y-4 rounded-2xl border border-ink/10 bg-paper p-5 shadow-card">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.restaurantName')}</label>
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.currencySetting')}</label>
            <input
              value={form.currency}
              onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.taxRate')}</label>
            <input
              type="number"
              value={form.taxRate}
              onChange={(e) => setForm((f) => ({ ...f, taxRate: Number(e.target.value) }))}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-500">{t('admin.languageSetting')}</label>
          <select
            value={form.defaultLanguage}
            onChange={(e) => setForm((f) => ({ ...f, defaultLanguage: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.nativeLabel}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-500">Address</label>
          <input
            value={form.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
          />
        </div>
        <PrimaryButton onClick={handleSave}>{t('common.save')}</PrimaryButton>
      </div>
    </div>
  )
}
