import StatCard from '../../components/dashboard/StatCard'
import ChartNote from '../../components/dashboard/ChartNote'
import DataTable from '../../components/dashboard/DataTable'
import { BarCard } from '../../components/dashboard/Charts'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { DEMO_RIDER_PAYOUT } from '../../config/billingConfig'
import { listAllOrders } from '../../services/orderService'
import { dayKey, lastDays } from '../../services/analyticsService'
import { fmtDate, inr } from '../../utils/format'
import { mine } from './riderState'

const SAMPLE = [6, 8, 7, 9, 10, 12, 11]
export default function DeliveryEarnings() {
  const [all] = usePolling(listAllOrders)
  if (!all) return <Spinner />
  const done = mine(all).filter((o) => o.stage >= 6)
  const data = lastDays(7).map((k, i) => {
    const n = SAMPLE[i] + done.filter((o) => dayKey(o.deliveredAt || o.createdAt) === k).length
    return { label: new Date(`${k}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short' }), earnings: n * DEMO_RIDER_PAYOUT }
  })
  const week = data.reduce((n, d) => n + d.earnings, 0)
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Earnings</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Last 7 days (sample + demo)" value={inr(week)} />
        <StatCard label="Per delivery (sample)" value={inr(DEMO_RIDER_PAYOUT)} />
        <StatCard label="Demo deliveries done" value={done.length} />
      </div>
      <ChartNote />
      <BarCard title="Daily earnings" data={data} xKey="label" yKey="earnings" currency />
      <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'restaurant', label: 'Restaurant', render: (o) => o.restaurant.name }, { key: 'at', label: 'Delivered', render: (o) => (o.deliveredAt ? fmtDate(o.deliveredAt) : '—') }, { key: 'pay', label: 'Payout', render: () => inr(DEMO_RIDER_PAYOUT) }]} rows={done} empty="Complete a delivery to see it here." />
    </div>
  )
}
