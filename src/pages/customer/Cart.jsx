import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CartItem from '../../components/cart/CartItem'
import BillingSummary from '../../components/billing/BillingSummary'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { useCart } from '../../context/CartContext'
import { getCoupons } from '../../services/couponStore'
import { useNotify } from '../../context/NotificationContext'

export default function Cart() {
  const cart = useCart()
  const { notify } = useNotify()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)

  if (!cart.items.length)
    return <EmptyState title="Your cart is empty" message="Add something tasty from a nearby restaurant." action={<Link className="btn-primary" to="/restaurants">Browse restaurants</Link>} />

  const apply = (c = code) => {
    if (cart.applyCoupon(c)) { setError(''); setCode(''); notify(`Coupon ${c.trim().toUpperCase()} applied`) } else setError('This coupon code is not valid.')
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <section aria-labelledby="cart-h">
        <div className="flex items-end justify-between">
          <div><h1 id="cart-h" className="text-3xl font-extrabold">Your cart</h1><p className="text-ink-soft">from <Link className="font-bold text-brand" to={`/restaurant/${cart.restaurant.id}`}>{cart.restaurant.name}</Link></p></div>
          <button className="text-sm font-bold text-red-600" onClick={() => setConfirmClear(true)}>Clear cart</button>
        </div>
        <ul className="card mt-4 divide-y divide-ink/10 px-4">{cart.items.map((i) => <CartItem key={i.id} item={i} onQty={cart.changeQty} onRemove={cart.removeItem} />)}</ul>
      </section>

      <aside className="card h-fit space-y-4 p-5" aria-label="Order summary">
        <div>
          <label htmlFor="coupon" className="text-sm font-bold">Coupon code</label>
          {cart.coupon ? (
            <p className="mt-1 flex items-center justify-between rounded-xl bg-green-50 px-3 py-2 text-sm text-green-800">{cart.coupon} applied <button className="font-bold underline" onClick={cart.removeCoupon}>Remove</button></p>
          ) : (
            <>
              <form className="mt-1 flex gap-2" onSubmit={(e) => { e.preventDefault(); apply() }}>
                <input id="coupon" className="input" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. WELCOME50" />
                <button className="btn-outline">Apply</button>
              </form>
              {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
              <div className="mt-2 flex flex-wrap gap-2">{Object.entries(getCoupons()).filter(([, c]) => c.active !== false).map(([k, c]) => (
                <button key={k} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold" onClick={() => apply(k)} title={c.label}>{k}</button>))}</div>
            </>
          )}
        </div>
        <BillingSummary totals={cart.totals} coupon={cart.coupon} />
        <button className="btn-primary w-full" onClick={() => navigate('/checkout')}>Proceed to checkout</button>
      </aside>
      {confirmClear && <ConfirmDialog title="Clear your cart?" message="All items will be removed." confirmLabel="Clear cart" onCancel={() => setConfirmClear(false)} onConfirm={() => { cart.clearCart(); setConfirmClear(false) }} />}
    </div>
  )
}
