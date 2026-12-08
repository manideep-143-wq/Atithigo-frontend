import { useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import FormInput from '../../components/forms/FormInput'
import BillingSummary from '../../components/billing/BillingSummary'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useLocationCtx } from '../../context/LocationContext'
import { useNotify } from '../../context/NotificationContext'
import { PAYMENT_METHODS, pay, recordFailedPayment } from '../../services/paymentService'
import { createOrder } from '../../services/orderService'
import { trackEvent } from '../../services/activityService'
import { getProfile } from '../../services/userService'
import { inr } from '../../utils/format'

export default function Checkout() {
  const { user } = useAuth()
  const cart = useCart()
  const { location } = useLocationCtx()
  const { notify } = useNotify()
  const navigate = useNavigate()
  const [v, setV] = useState(() => { const p = getProfile(user.id); const d = p.addresses.find((a) => a.isDefault); return { name: user.name || '', phone: p.phone || '', address: d?.text || '', pincode: '' } })
  const [method, setMethod] = useState('upi')
  const [demoOutcome, setDemoOutcome] = useState('success')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const submitting = useRef(false) // blocks double clicks
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value })

  if (!cart.items.length) return <EmptyState title="Nothing to check out" message="Your cart is empty." action={<Link className="btn-primary" to="/restaurants">Browse restaurants</Link>} />
  if (user && user.role !== 'customer') return <Navigate to="/" replace />

  const validate = () => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a 10-digit Indian mobile number.'
    if (v.address.trim().length < 8) e.address = 'Enter your full delivery address.'
    if (!/^\d{6}$/.test(v.pincode)) e.pincode = 'Enter a 6-digit PIN code.'
    return e
  }

  const place = async (e) => {
    e.preventDefault()
    if (submitting.current) return
    const errs = validate(); setErrors(errs)
    if (Object.keys(errs).length) return
    submitting.current = true; setBusy(true)
    try {
      const result = await pay({ method, amount: cart.totals.total, demoOutcome })
      if (result.status === 'failed') { recordFailedPayment({ method, amount: cart.totals.total }); setErrors({ form: 'Payment failed (demo). No order was placed. Try again or choose another method.' }); return }
      const order = await createOrder({
        userId: user.id, customer: { name: v.name.trim(), phone: v.phone },
        address: `${v.address.trim()}, ${location.label}, ${v.pincode}`,
        restaurant: cart.restaurant, items: cart.items, totals: cart.totals, coupon: cart.coupon,
        payment: { method, status: result.status, reference: result.reference },
      })
      trackEvent('order_completed', { orderId: order.id })
      if (cart.coupon) trackEvent('coupon_redeemed', { code: cart.coupon })
      cart.clearCart()
      notify('Order placed')
      navigate(`/orders/${order.id}`, { state: { justPlaced: true }, replace: true })
    } catch (err) { setErrors({ form: err.message || 'Could not place the order.' }) }
    finally { submitting.current = false; setBusy(false) }
  }

  return (
    <form onSubmit={place} noValidate className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-8">
        <h1 className="text-3xl font-extrabold">Checkout</h1>
        <section className="card space-y-3 p-5" aria-labelledby="del-h">
          <h2 id="del-h" className="text-xl font-bold">Delivery details</h2>
          <FormInput id="c-name" label="Full name" value={v.name} onChange={on('name')} error={errors.name} />
          <FormInput id="c-phone" label="Contact number" inputMode="numeric" maxLength={10} value={v.phone} onChange={on('phone')} error={errors.phone} />
          <FormInput id="c-addr" label="Address (house, street)" value={v.address} onChange={on('address')} error={errors.address} />
          <p className="text-sm text-ink-soft">Area: {location.label} (change it from the top bar)</p>
          <FormInput id="c-pin" label="PIN code" inputMode="numeric" maxLength={6} value={v.pincode} onChange={on('pincode')} error={errors.pincode} />
        </section>

        <fieldset className="card p-5">
          <legend className="px-1 text-xl font-bold">Payment method</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {PAYMENT_METHODS.map((m) => (
              <label key={m.key} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 ${method === m.key ? 'border-brand bg-brand-soft' : 'border-ink/15'}`}>
                <input type="radio" name="method" value={m.key} checked={method === m.key} onChange={() => setMethod(m.key)} />{m.label}
              </label>
            ))}
          </div>
          {method === 'cod'
            ? <p className="mt-3 text-sm text-ink-soft">Pay {inr(cart.totals.total)} in cash when the order arrives.</p>
            : (
              <label className="mt-4 block rounded-xl bg-amber-50 p-3 text-sm">
                <span className="font-bold">Demo mode:</span> no real payment is made. Choose the simulated result:
                <select className="input mt-2" value={demoOutcome} onChange={(e) => setDemoOutcome(e.target.value)}>
                  <option value="success">Successful</option><option value="pending">Pending</option><option value="failed">Failed</option>
                </select>
              </label>
            )}
        </fieldset>
      </div>

      <aside className="card h-fit space-y-4 p-5" aria-label="Order summary">
        <h2 className="text-xl font-bold">Order summary</h2>
        <p className="text-sm text-ink-soft">{cart.restaurant.name}</p>
        <ul className="space-y-1 text-sm">{cart.items.map((i) => <li key={i.id} className="flex justify-between"><span>{i.qty} × {i.name}</span><span>{inr(i.price * i.qty)}</span></li>)}</ul>
        <div className="border-t border-ink/10 pt-3"><BillingSummary totals={cart.totals} coupon={cart.coupon} /></div>
        {errors.form && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{errors.form}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Processing…' : method === 'cod' ? 'Place order' : `Pay ${inr(cart.totals.total)} (demo)`}</button>
      </aside>
    </form>
  )
}
