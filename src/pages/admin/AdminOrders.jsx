import { useState } from 'react'
import DataTable from '../../components/dashboard/DataTable'
import PaymentStatus from '../../components/common/PaymentStatus'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { ORDER_STAGES, listAllOrders, orderState } from '../../services/orderService'
import { fmtDate, inr } from '../../utils/format'
export default function AdminOrders() {
  const [all] = usePolling(listAllOrders)
  const [f, setF] = useState('all')
  if (!all) return <Spinner />
  const rows = all.filter((o) => f === 'all' || orderState(o) === f)
  const cols = [{ key: 'id', label: 'Order' }, { key: 'd', label: 'Placed', render: (o) => fmtDate(o.createdAt) }, { key: 'r', label: 'Restaurant', render: (o) => o.restaurant.name }, { key: 'c', label: 'Customer', render: (o) => o.customer.name },
    { key: 't', label: 'Total', render: (o) => inr(o.totals.total) }, { key: 's', label: 'Status', render: (o) => (o.cancelled ? 'Cancelled' : ORDER_STAGES[o.stage]) }, { key: 'p', label: 'Payment', render: (o) => <PaymentStatus status={o.payment.status} method={o.payment.method} /> }]
  return <div className="space-y-4"><h1 className="text-3xl font-extrabold">Orders</h1>
    <label className="text-sm font-medium">Show <select className="input ml-2 w-auto py-1.5" value={f} onChange={(e) => setF(e.target.value)}><option value="all">All</option><option value="active">Active</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label>
    <DataTable columns={cols} rows={rows} empty="No demo orders yet. Place one as the customer." /></div>
}
