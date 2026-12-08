import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EmptyState from '../../components/common/EmptyState'
import PaymentStatus from '../../components/common/PaymentStatus'
import Spinner from '../../components/common/Spinner'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import useAsync from '../../hooks/useAsync'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useNotify } from '../../context/NotificationContext'
import { ORDER_STAGES, canCancel, cancelOrder, listOrders, orderState } from '../../services/orderService'
import { fmtDate, inr } from '../../utils/format'

const TABS = [['active', 'Active'], ['completed', 'Completed'], ['cancelled', 'Cancelled']]

export default function Orders() {
  const { user } = useAuth()
  const cart = useCart()
  const { notify } = useNotify()
  const navigate = useNavigate()
  const [tab, setTab] = useState('active')
  const [version, setVersion] = useState(0)
  const [toCancel, setToCancel] = useState(null)
  const { loading, data } = useAsync(() => listOrders(user.id), [version])

  const reorder = (o) => { cart.replaceCart(o.restaurant, o.items); notify('Items added to your cart'); navigate('/cart') }
  const list = (data || []).filter((o) => orderState(o) === tab)

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Your orders</h1>
      <div className="mt-4 flex gap-2" role="tablist">
        {TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-4 py-1.5 font-medium ${tab === k ? 'bg-ink text-white' : 'bg-white shadow-card'}`}>{l}</button>)}
      </div>
      <div className="mt-6 space-y-4">
        {loading ? <Spinner /> : list.length === 0 ? (
          <EmptyState title={`No ${tab} orders`} message={data?.length ? 'Check another tab.' : 'When you place an order it will show up here.'} action={<Link className="btn-primary" to="/restaurants">Order food</Link>} />
        ) : list.map((o) => (
          <article key={o.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><h2 className="font-bold">{o.restaurant.name}</h2><p className="text-sm text-ink-soft">{o.id} · {fmtDate(o.createdAt)}</p></div>
              <div className="text-right"><p className="font-bold">{inr(o.totals.total)}</p><PaymentStatus status={o.payment.status} method={o.payment.method} /></div>
            </div>
            <p className="mt-2 text-sm">{o.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}</p>
            {tab === 'active' && <p className="mt-1 text-sm font-medium text-brand">{ORDER_STAGES[o.stage]}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className="btn-outline py-1.5 text-sm" to={`/orders/${o.id}`}>Details</Link>
              {tab === 'active' && <Link className="btn-primary py-1.5 text-sm" to={`/orders/${o.id}/track`}>Track</Link>}
              <Link className="btn-outline py-1.5 text-sm" to={`/invoices/${o.id}`}>View invoice</Link>
              <button className="btn-outline py-1.5 text-sm" onClick={() => reorder(o)}>Reorder</button>
              {canCancel(o) && <button className="btn-outline py-1.5 text-sm text-red-700" onClick={() => setToCancel(o)}>Cancel</button>}
            </div>
          </article>
        ))}
      </div>
      {toCancel && <ConfirmDialog title="Cancel this order?" message={`Order ${toCancel.id} will be cancelled.`} confirmLabel="Cancel order" onCancel={() => setToCancel(null)}
        onConfirm={async () => { await cancelOrder(toCancel.id); setToCancel(null); setVersion((x) => x + 1); notify('Order cancelled') }} />}
    </div>
  )
}
