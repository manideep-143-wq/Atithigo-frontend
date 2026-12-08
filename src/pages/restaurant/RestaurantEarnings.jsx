import StatCard from '../../components/dashboard/StatCard'
import ChartNote from '../../components/dashboard/ChartNote'
import DataTable from '../../components/dashboard/DataTable'
import { LineCard } from '../../components/dashboard/Charts'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { getBillingConfig } from '../../config/billingConfig'
import { listAllOrders } from '../../services/orderService'
import { SETTLEMENTS, financeRows, orderFinance, sumRows } from '../../services/analyticsService'
import { fmtDate, inr } from '../../utils/format'
import { DEMO_RESTAURANT_ID } from './constants'

export default function RestaurantEarnings() {
  const [all] = usePolling(listAllOrders)
  if (!all) return <Spinner />
  const mine = all.filter((o) => o.restaurant.id === DEMO_RESTAURANT_ID)
  const rows = financeRows(mine, { scope: 'restaurant' })
  const t = sumRows(rows)
  const bills = mine.map((o) => ({ ...o, ...orderFinance(o) }))
  const pct = getBillingConfig().commissionPercent

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Earnings and billing</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Gross order value (7 days)" value={inr(t.gross)} />
        <StatCard label={`Platform commission (${pct}%)`} value={`− ${inr(t.commission)}`} hint="Charged on the food subtotal. Rate is set by the admin." />
        <StatCard label="Net payable to you" value={inr(t.net)} />
      </div>
      <ChartNote />
      <LineCard title="Gross vs net by day" data={rows} xKey="label" lines={[['gross', 'Gross'], ['net', 'Net']]} currency />

      <section><h2 className="mb-2 text-xl font-bold">Daily sales</h2>
        <DataTable rowKey="key" columns={[{ key: 'label', label: 'Day' }, { key: 'orders', label: 'Orders' }, { key: 'gross', label: 'Gross', render: (r) => inr(r.gross) }, { key: 'commission', label: 'Commission', render: (r) => inr(r.commission) }, { key: 'net', label: 'Net', render: (r) => inr(r.net) }]} rows={rows} /></section>

      <section><h2 className="mb-2 text-xl font-bold">Order bills (demo orders)</h2>
        <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'createdAt', label: 'Date', render: (o) => fmtDate(o.createdAt) }, { key: 'food', label: 'Food value', render: (o) => inr(o.food) }, { key: 'commission', label: 'Commission', render: (o) => inr(o.commission) }, { key: 'net', label: 'Net', render: (o) => (o.cancelled ? 'Cancelled' : inr(o.net)) }]} rows={bills} empty="No demo orders yet." /></section>

      <section><h2 className="mb-2 text-xl font-bold">Settlement history (sample)</h2>
        <DataTable rowKey="ref" columns={[{ key: 'ref', label: 'Reference' }, { key: 'period', label: 'Period' }, { key: 'amount', label: 'Amount', render: (r) => (r.amount ? inr(r.amount) : '—') }, { key: 'status', label: 'Status' }]} rows={SETTLEMENTS} /></section>
    </div>
  )
}
