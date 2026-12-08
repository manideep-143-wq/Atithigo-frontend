import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import BillingSummary from '../../components/billing/BillingSummary'
import OrderTimeline from '../../components/tracking/OrderTimeline'
import PaymentStatus from '../../components/common/PaymentStatus'
import EmptyState from '../../components/common/EmptyState'
import Spinner from '../../components/common/Spinner'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import useAsync from '../../hooks/useAsync'
import { useAuth } from '../../context/AuthContext'
import { useNotify } from '../../context/NotificationContext'
import { canCancel, cancelOrder, getOrder } from '../../services/orderService'
import { fmtDate } from '../../utils/format'

export default function OrderDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { notify } = useNotify()
  const justPlaced = useLocation().state?.justPlaced
  const [version, setVersion] = useState(0)
  const [ask, setAsk] = useState(false)
  const { loading, data: o } = useAsync(() => getOrder(id), [id, version])

  if (loading) return <div className="grid place-items-center py-20"><Spinner /></div>
  if (!o || o.userId !== user.id) return <EmptyState title="Order not found" message="We could not find this order." action={<Link className="btn-primary" to="/orders">Your orders</Link>} />

  const pay = o.payment
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {justPlaced && (
        <div role="status" className="rounded-2xl bg-green-50 p-4 text-green-900">
          <p className="font-bold">{pay.status === 'pending' && pay.method !== 'cod' ? 'Order placed. Payment is pending.' : 'Order placed.'}</p>
          <p className="text-sm">{pay.method === 'cod' ? 'Pay in cash on delivery.' : 'This is a demo: no real payment was made.'} Your invoice is ready.</p>
        </div>
      )}
      <div>
        <h1 className="text-3xl font-extrabold">Order {o.id}</h1>
        <p className="text-ink-soft">{o.restaurant.name} · {fmtDate(o.createdAt)}</p>
        <p className="mt-1"><PaymentStatus status={pay.status} method={pay.method} /></p>
      </div>
      <section className="card p-5"><h2 className="mb-3 font-bold">Progress</h2><OrderTimeline stage={o.stage} cancelled={o.cancelled} /></section>
      <section className="card p-5">
        <h2 className="mb-3 font-bold">Items</h2>
        <ul className="mb-4 space-y-1 text-sm">{o.items.map((i) => <li key={i.id}>{i.qty} × {i.name}</li>)}</ul>
        <BillingSummary totals={o.totals} coupon={o.coupon} />
        <p className="mt-4 text-sm text-ink-soft">Delivering to: {o.address}</p>
      </section>
      <div className="flex flex-wrap gap-2">
        {!o.cancelled && o.stage < 6 && <Link className="btn-primary" to={`/orders/${o.id}/track`}>Track order</Link>}
        <Link className="btn-outline" to={`/invoices/${o.id}`}>View invoice</Link>
        {canCancel(o) && <button className="btn-outline text-red-700" onClick={() => setAsk(true)}>Cancel order</button>}
        <Link className="btn-outline" to="/contact">Need help?</Link>
      </div>
      {ask && <ConfirmDialog title="Cancel this order?" message="You can only cancel before the kitchen starts preparing." confirmLabel="Cancel order" onCancel={() => setAsk(false)}
        onConfirm={async () => { await cancelOrder(o.id); setAsk(false); setVersion((x) => x + 1); notify('Order cancelled') }} />}
    </div>
  )
}
