import EmptyState from '../../components/common/EmptyState'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { useNotify } from '../../context/NotificationContext'
import { restaurants } from '../../data/restaurants'
import { listAllOrders } from '../../services/orderService'
import { runAction } from '../../services/workflowService'
import { inr } from '../../utils/format'
import { mine, useRiderOnline } from './riderState'

const NEXT = (o) =>
  o.stage === 3 && !o.atRestaurant ? ['dReached', 'Reached restaurant', 'Marked as reached']
  : o.stage === 3 ? ['dPicked', 'Picked up', 'Order picked up']
  : o.stage === 4 ? ['dOut', 'Out for delivery', 'Out for delivery']
  : o.stage === 5 ? ['dDelivered', 'Mark delivered', 'Delivered'] : null
const km = (o) => restaurants.find((r) => r.id === o.restaurant.id)?.distanceKm

export default function DeliveryOrders() {
  const { notify } = useNotify()
  const [all, refresh] = usePolling(listAllOrders)
  const [online] = useRiderOnline()
  if (!all) return <Spinner />
  const act = async (id, a, msg) => { await runAction(id, a); refresh(); notify(msg) }

  const requests = online ? all.filter((o) => !o.cancelled && o.stage === 2 && o.ready && !o.partner && !(o.declinedBy || []).length) : []
  const active = mine(all).filter((o) => !o.cancelled && o.stage >= 3 && o.stage <= 5)
  const done = mine(all).filter((o) => o.stage >= 6)

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-extrabold">Deliveries</h1>
      {!online && <p className="rounded-xl bg-amber-50 p-3 text-sm">You are offline. Go online from the Overview page to see new requests.</p>}

      <section aria-labelledby="req"><h2 id="req" className="mb-3 text-xl font-bold">New requests ({requests.length})</h2>
        {requests.length === 0 ? <EmptyState title="No requests right now" message="Orders appear here when a restaurant marks them ready for pickup." /> : requests.map((o) => (
          <article key={o.id} className="card mb-3 p-5">
            <p className="font-bold">{o.restaurant.name} → {o.customer.name}</p>
            <p className="text-sm text-ink-soft">Pickup: {o.restaurant.name}, {o.restaurant.area} · Drop: {o.address}</p>
            <p className="text-sm">Approx. distance to restaurant: {km(o)} km (sample) · Payout {inr(40)}</p>
            <div className="mt-3 flex gap-2"><button className="btn-primary py-1.5 text-sm" onClick={() => act(o.id, 'dAccept', 'Delivery accepted')}>Accept</button><button className="btn-outline py-1.5 text-sm" onClick={() => act(o.id, 'dDecline', 'Request declined')}>Decline</button></div>
          </article>))}
      </section>

      <section aria-labelledby="act"><h2 id="act" className="mb-3 text-xl font-bold">My active deliveries ({active.length})</h2>
        {active.length === 0 ? <p className="text-ink-soft">No active deliveries.</p> : active.map((o) => {
          const next = NEXT(o)
          return (
            <article key={o.id} className="card mb-3 p-5">
              <p className="font-bold">{o.id} · {o.restaurant.name}</p>
              <p className="text-sm text-ink-soft">Pickup: {o.restaurant.area} · Drop: {o.address}</p>
              <p className="text-sm">Customer: {o.customer.name}, {o.customer.phone}</p>
              {o.payment.method === 'cod' && o.payment.status === 'pending' && <p className="mt-2 rounded-lg bg-amber-50 p-2 text-sm font-medium">Collect {inr(o.totals.total)} in cash at delivery.</p>}
              <p className="mt-2 text-sm font-medium text-brand">{o.stage === 3 && !o.atRestaurant ? 'Accepted' : o.stage === 3 ? 'At restaurant' : o.stage === 4 ? 'Picked up' : 'Out for delivery'}</p>
              {next && <button className="btn-primary mt-3 py-1.5 text-sm" onClick={() => act(o.id, next[0], next[2])}>{next[1]}</button>}
            </article>)
        })}
      </section>

      <section aria-labelledby="dn"><h2 id="dn" className="mb-3 text-xl font-bold">Completed ({done.length})</h2>
        {done.length === 0 ? <p className="text-ink-soft">No completed deliveries yet.</p> : <ul className="space-y-2">{done.map((o) => <li key={o.id} className="card p-4 text-sm">{o.id} · {o.restaurant.name} → {o.customer.name} {o.payment.cashCollected && <span className="ml-2 font-bold text-green-700">Cash collected</span>}</li>)}</ul>}
      </section>
    </div>
  )
}
