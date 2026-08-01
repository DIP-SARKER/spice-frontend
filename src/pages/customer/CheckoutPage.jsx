import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CreditCard, HandCoins, Check, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTranslation } from '../../i18n/LanguageContext'
import { useCart } from '../../context/CartContext'
import { orderApi } from '../../api/mockApi'
import { PAYMENT_METHODS } from '../../data/dummyData'
import { formatCurrency } from '../../utils/format'
import { PrimaryButton } from '../../components/common/Ui'

export default function CheckoutPage() {
  const { table } = useParams()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { lines, subtotal, clear } = useCart()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [method, setMethod] = useState(null) // 'online' | 'waiter'
  const [gateway, setGateway] = useState(null)
  const [placing, setPlacing] = useState(false)

  const onlineGateways = PAYMENT_METHODS.filter((m) => m.type === 'online')
  const waiterMethod = PAYMENT_METHODS.find((m) => m.type === 'offline')

  async function handlePlaceOrder() {
    if (lines.length === 0) return
    if (method === 'online' && !gateway) {
      toast.error(t('checkout.selectGateway'))
      return
    }

    setPlacing(true)
    const order = await orderApi.createOrder({
      tableNumber: Number(table),
      customerName: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      paymentMethod: method === 'online' ? gateway.id : waiterMethod.id,
      paymentType: method === 'online' ? 'online' : 'offline',
      items: lines.map((l) => ({ id: l.id, name: l.name, price: l.price, quantity: l.quantity, notes: l.notes })),
    })

    if (method === 'online') {
      // Simulate gateway redirect + success callback.
      await orderApi.payOnline(order.id)
    } else {
      await orderApi.requestWaiter(order.id, Number(table), subtotal)
    }

    clear()
    setPlacing(false)
    navigate(`/menu/table/${table}/orders/${order.id}`)
  }

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-ink"
      >
        <ArrowLeft size={16} /> {t('common.back')}
      </button>

      <h1 className="mb-5 font-display text-2xl font-semibold text-ink">{t('checkout.title')}</h1>

      <div className="space-y-4">
        <div className="ticket p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">{t('checkout.tableNumber')}</span>
            <span className="rounded-full bg-mango-50 px-3 py-1 font-mono text-sm font-semibold text-mango-700">
              {table}
            </span>
          </div>
          <div className="ticket-perforation grid grid-cols-1 gap-3 pt-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">{t('checkout.yourName')}</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('checkout.yourNamePlaceholder')}
                className="w-full rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-sm focus:border-mango-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">{t('checkout.phone')}</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('checkout.phonePlaceholder')}
                className="w-full rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-sm focus:border-mango-500"
              />
            </div>
          </div>
          <div className="mt-3">
            <label className="mb-1 block text-xs font-semibold text-slate-500">{t('checkout.orderNotes')}</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('checkout.orderNotesPlaceholder')}
              rows={2}
              className="w-full resize-none rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-ink">{t('checkout.paymentMethod')}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              onClick={() => setMethod('online')}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                method === 'online' ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-paper text-ink hover:bg-ink/5'
              }`}
            >
              <CreditCard size={20} className="mt-0.5 shrink-0" />
              <span>
                <span className="block font-semibold">{t('checkout.payOnline')}</span>
                <span className={`mt-0.5 block text-xs ${method === 'online' ? 'text-paper/70' : 'text-slate-500'}`}>
                  {t('checkout.payOnlineHint')}
                </span>
              </span>
            </button>
            <button
              onClick={() => {
                setMethod('waiter')
                setGateway(null)
              }}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                method === 'waiter' ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-paper text-ink hover:bg-ink/5'
              }`}
            >
              <HandCoins size={20} className="mt-0.5 shrink-0" />
              <span>
                <span className="block font-semibold">{t('checkout.payWaiter')}</span>
                <span className={`mt-0.5 block text-xs ${method === 'waiter' ? 'text-paper/70' : 'text-slate-500'}`}>
                  {t('checkout.payWaiterHint')}
                </span>
              </span>
            </button>
          </div>

          {method === 'online' && (
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {onlineGateways.map((gw) => (
                <button
                  key={gw.id}
                  onClick={() => setGateway(gw)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-sm font-medium transition-colors ${
                    gateway?.id === gw.id
                      ? 'border-mango-500 bg-mango-50 text-mango-700'
                      : 'border-ink/15 bg-paper text-ink hover:bg-ink/5'
                  }`}
                >
                  <span className="text-xl">{gw.logo}</span>
                  {gw.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="ticket-perforation flex items-center justify-between pt-4">
          <span className="font-semibold text-ink">{t('common.total')}</span>
          <span className="font-mono text-xl font-semibold text-ink">{formatCurrency(subtotal)}</span>
        </div>

        <PrimaryButton
          className="w-full py-3.5"
          disabled={!method || placing || lines.length === 0}
          onClick={handlePlaceOrder}
        >
          {placing ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {method === 'waiter' ? t('checkout.requestingWaiter') : t('common.loading')}
            </>
          ) : method === 'online' && gateway ? (
            <>
              <Check size={16} /> {t('checkout.pay', { amount: formatCurrency(subtotal) })}
            </>
          ) : method === 'waiter' ? (
            t('checkout.requestWaiter')
          ) : (
            t('checkout.placeOrder')
          )}
        </PrimaryButton>
        {!method && <p className="text-center text-xs text-slate-400">{t('checkout.choosePayment')}</p>}
      </div>
    </div>
  )
}
