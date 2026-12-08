import StatCard from '../../components/dashboard/StatCard'
import ChartNote from '../../components/dashboard/ChartNote'
import { BarCard } from '../../components/dashboard/Charts'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { listAllOrders } from '../../services/orderService'
import { dayKey, financeRows, orderFinance } from '../../services/analyticsService'
import { inr } from '../../utils/format'
import { DEMO_RESTAURANT_ID, RESTAURANT_RATING } from './constants'

export default function RestaurantHome() {
  const [all] = usePolling(listAllOrders)
  if (!all) return <Spinner />
  const mine = all.filter((o) => o.restaurant.id === DEMO_RESTAURANT_ID)
  const today = dayKey(Date.now())
  const todays = mine.filter((o) => dayKey(o.createdAt) === today)
  const rows = financeRows(mine, { scope: 'restaurant' })
  const todayRow = rows.find((r) => r.key === today)
  const monthKey = today.slice(0, 7)
  const month = financeRows(mine, { scope: 'restaurant' }).filter((r) => r.key.startsWith(monthKey)).reduce((n, r) => n + r.gross, 0)

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Paradise Biryani · Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Today's orders" value={todayRow?.orders ?? 0} hint={`${todays.length} placed in this demo`} />
        <StatCard label="Pending (new)" value={mine.filter((o) => !o.cancelled && o.stage === 0).length} />
        <StatCard label="Completed (demo orders)" value={mine.filter((o) => o.stage >= 6).length} />
        <StatCard label="Today's sales" value={inr(todayRow?.gross ?? 0)} />
        <StatCard label="Revenue this week (sample + demo)" value={inr(month)} />
        <StatCard label="Average rating" value={`${RESTAURANT_RATING} / 5`} />
      </div>
      <ChartNote />
      <BarCard title="Daily sales (last 7 days)" data={rows} xKey="label" yKey="gross" currency />
    </div>
  )
}
