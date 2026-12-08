import StatCard from '../../components/dashboard/StatCard'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { DEMO_RIDER_PAYOUT } from '../../config/billingConfig'
import { listAllOrders } from '../../services/orderService'
import { dayKey } from '../../services/analyticsService'
import { inr } from '../../utils/format'
import { mine, useRiderOnline } from './riderState'

export default function DeliveryHome() {
  const [all] = usePolling(listAllOrders)
  const [online, setOnline] = useRiderOnline()
  if (!all) return <Spinner />
  const m = mine(all)
  const active = m.filter((o) => !o.cancelled && o.stage >= 3 && o.stage <= 5)
  const done = m.filter((o) => o.stage >= 6)
  const today = done.filter((o) => o.deliveredAt && dayKey(o.deliveredAt) === dayKey(Date.now()))
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Hello, Imran</h1>
      <label className="card flex items-center justify-between p-5 font-medium">
        <span>{online ? 'You are online' : 'You are offline'}<span className="block text-sm font-normal text-ink-soft">{online ? 'You can see new delivery requests.' : 'Go online to receive delivery requests.'}</span></span>
        <input type="checkbox" className="h-5 w-5" checked={online} onChange={(e) => setOnline(e.target.checked)} aria-label="Available for deliveries" />
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active deliveries" value={active.length} />
        <StatCard label="Delivered today" value={today.length} />
        <StatCard label="Earned today" value={inr(today.length * DEMO_RIDER_PAYOUT)} hint={`Sample payout ${inr(DEMO_RIDER_PAYOUT)} per delivery`} />
      </div>
    </div>
  )
}
