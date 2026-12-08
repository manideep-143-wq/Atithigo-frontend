import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useNotify } from '../../context/NotificationContext'
import useAsync from '../../hooks/useAsync'
import useFavorites from '../../hooks/useFavorites'
import { getCoupons } from '../../services/couponStore'
import { listOrders } from '../../services/orderService'
import { POINTS_RULE, loyaltyPoints, referralCode } from '../../services/loyaltyService'
import { restaurants } from '../../data/restaurants'

export default function Offers() {
  const { user } = useAuth()
  const cart = useCart()
  const { notify } = useNotify()
  const { fav } = useFavorites()
  const customer = user?.role === 'customer'
  const { data: orders } = useAsync(() => (customer ? listOrders(user.id) : Promise.resolve([])), [customer])
  const coupons = Object.entries(getCoupons()).filter(([, c]) => c.active !== false)
  const favRestaurant = restaurants.find((r) => fav.restaurants.includes(r.id))

  const apply = (code) => (cart.items.length ? (cart.applyCoupon(code) ? notify(`${code} applied to your cart`) : notify('Could not apply this coupon.', 'error')) : notify('Add items to your cart first, then apply the coupon.', 'error'))
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); notify('Copied') } catch { notify('Could not copy. Select and copy it by hand.', 'error') } }

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-extrabold">Offers</h1>
      <section aria-labelledby="cp"><h2 id="cp" className="mb-3 text-xl font-bold">Coupons</h2>
        <div className="grid gap-4 sm:grid-cols-2">{coupons.map(([code, c]) => (
          <div key={code} className="card border-l-4 border-brand p-5"><p className="font-display text-xl font-extrabold">{code}</p><p className="text-ink-soft">{c.label}</p>
            <div className="mt-3 flex gap-2"><button className="btn-primary py-1.5 text-sm" onClick={() => apply(code)}>Apply to cart</button><button className="btn-outline py-1.5 text-sm" onClick={() => copy(code)}>Copy code</button></div></div>))}
          {coupons.length === 0 && <p className="text-ink-soft">No active coupons right now.</p>}</div>
        <p className="mt-2 text-xs text-ink-soft">Coupon rules are checked again by the backend when you pay.</p></section>

      {customer && <section aria-labelledby="ref" className="grid gap-4 sm:grid-cols-2">
        <h2 id="ref" className="sr-only">Referral and loyalty</h2>
        <div className="card p-5"><p className="font-bold">Your referral code</p><p className="mt-1 font-display text-2xl font-extrabold">{referralCode(user)}</p><p className="text-sm text-ink-soft">Share it with friends. Rewards need the backend to verify sign-ups.</p><button className="btn-outline mt-3 py-1.5 text-sm" onClick={() => copy(referralCode(user))}>Copy code</button></div>
        <div className="card p-5"><p className="font-bold">Loyalty points</p><p className="mt-1 font-display text-2xl font-extrabold">{loyaltyPoints(orders || [])}</p><p className="text-sm text-ink-soft">{POINTS_RULE}. Points can be redeemed once the backend is connected.</p></div>
      </section>}

      <section aria-labelledby="pf"><h2 id="pf" className="mb-3 text-xl font-bold">For you</h2>
        <ul className="space-y-2 text-ink-soft">
          {customer && orders?.length === 0 && <li>New here? Try <b>WELCOME50</b> on your first order.</li>}
          {favRestaurant && <li>You saved {favRestaurant.name}. <Link className="font-bold text-brand" to={`/restaurant/${favRestaurant.id}`}>Order again</Link></li>}
          <li>Looking for something quick? <Link className="font-bold text-brand" to="/restaurants?under30=1">See restaurants under 30 minutes</Link> (estimates).</li>
        </ul></section>
    </div>
  )
}
