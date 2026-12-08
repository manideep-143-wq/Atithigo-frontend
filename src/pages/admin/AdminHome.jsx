import StatCard from '../../components/dashboard/StatCard'
import ChartNote from '../../components/dashboard/ChartNote'
import { BarCard, PieCard } from '../../components/dashboard/Charts'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { restaurants } from '../../data/restaurants'
import { partners, TOTAL_CUSTOMERS } from '../../data/adminSamples'
import { listAllOrders } from '../../services/orderService'
import { financeRows, statusCounts, sumRows } from '../../services/analyticsService'
import { inr } from '../../utils/format'

export default function AdminHome() {
  const [all] = usePolling(listAllOrders)
  if (!all) return <Spinner />
  const rows = financeRows(all)
  const t = sumRows(rows)
  const st = statusCounts(all)
  const total = st.reduce((n, s) => n + s.value, 0)
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Platform overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Customers (sample)" value={TOTAL_CUSTOMERS.toLocaleString('en-IN')} />
        <StatCard label="Restaurants" value={restaurants.length} />
        <StatCard label="Active delivery partners" value={partners.filter((p) => p.online).length} />
        <StatCard label="Total orders" value={total.toLocaleString('en-IN')} />
        <StatCard label="Completed" value={st[0].value} />
        <StatCard label="Cancelled" value={st[1].value} />
        <StatCard label="Commission revenue (7 days)" value={inr(t.commission)} />
        <StatCard label="Order value (7 days)" value={inr(t.gross)} />
      </div>
      <ChartNote />
      <div className="grid gap-4 lg:grid-cols-2"><BarCard title="Daily orders" data={rows} xKey="label" yKey="orders" /><PieCard title="Order status" data={st} /></div>
    </div>
  )
}
