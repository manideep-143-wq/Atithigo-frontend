import ChartNote from '../../components/dashboard/ChartNote'
import { BarCard, LineCard, PieCard } from '../../components/dashboard/Charts'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { listAllOrders } from '../../services/orderService'
import { MONTHLY, POPULAR_CATEGORIES, POPULAR_RESTAURANTS, financeRows, statusCounts } from '../../services/analyticsService'

export default function AdminAnalytics() {
  const [all] = usePolling(listAllOrders)
  if (!all) return <Spinner />
  const rows = financeRows(all)
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Analytics</h1>
      <ChartNote />
      <div className="grid gap-4 lg:grid-cols-2">
        <BarCard title="Daily orders" data={rows} xKey="label" yKey="orders" />
        <LineCard title="Weekly sales (daily, last 7 days)" data={rows} xKey="label" lines={[['gross', 'Sales']]} currency />
        <BarCard title="Monthly revenue" data={MONTHLY} xKey="month" yKey="gross" currency />
        <BarCard title="Popular restaurants (orders)" data={POPULAR_RESTAURANTS} xKey="name" yKey="orders" />
        <PieCard title="Popular food categories (%)" data={POPULAR_CATEGORIES} />
        <PieCard title="Order status" data={statusCounts(all)} />
      </div>
    </div>
  )
}
