import { useState } from 'react'
import EmptyState from '../../components/common/EmptyState'
import PaymentStatus from '../../components/common/PaymentStatus'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { useNotify } from '../../context/NotificationContext'
import { listAllOrders } from '../../services/orderService'
import { runAction } from '../../services/workflowService'
import { fmtDate, inr } from '../../utils/format'
import { DEMO_RESTAURANT_ID } from './constants'

const TABS = {
  new: ['New', (o) => !o.cancelled && o.stage === 0],
  preparing: ['Preparing', (o) => !o.cancelled && (o.stage === 1 || (o.stage === 2 && !o.ready))],
  ready: ['Ready / with rider', (o) => !o.cancelled && ((o.stage === 2 && o.ready) || (o.stage >= 3 && o.stage <= 5))],
  done: ['Completed', (o) => !o.cancelled && o.stage >= 6],
  cancelled: ['Cancelled', (o) => o.cancelled],
}
const REASONS = ['Item out of stock', 'Kitchen is too busy', 'Closing soon', 'Other']

export default function RestaurantOrders() {
  const { notify } = useNotify()
  const [all, refresh] = usePolling(listAllOrders)
  const [tab, setTab] = useState('new')
  const [open, setOpen] = useState(null) // order id whose details are expanded
  const [rejecting, setRejecting] = useState(null)
  const [reason, setReason] = useState(REASONS[0])

  if (!all) return <Spinner />
  const mine = all.filter((o) => o.restaurant.id === DEMO_RESTAURANT_ID)
  const list = mine.filter(TABS[tab][1])
  const act = async (id, action, arg, msg) => { await runAction(id, action, arg); refresh(); notify(msg) }

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Orders</h1>
      <p className="text-sm text-ink-soft">New orders from the customer demo appear here automatically.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist">
        {Object.entries(TABS).map(([k, [label, f]]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-4 py-1.5 font-medium ${tab === k ? 'bg-ink text-white' : 'bg-white shadow-card'}`}>{label} ({mine.filter(f).length})</button>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {list.length === 0 && <EmptyState title={`No ${TABS[tab][0].toLowerCase()} orders`} message="Place an order as the customer (Paradise Biryani) to see it here." />}
        {list.map((o) => (
          <article key={o.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><h2 className="font-bold">{o.id}</h2><p className="text-sm text-ink-soft">{fmtDate(o.createdAt)} · {o.customer.name}</p></div>
              <div className="text-right"><p className="font-bold">{inr(o.totals.total)}</p><PaymentStatus status={o.payment.status} method={o.payment.method} /></div>
            </div>
            <p className="mt-2 text-sm">{o.items.map((i) => `${i.qty} × ${i.name}${i.note ? ` (${i.note})` : ''}`).join(', ')}</p>
            {o.rejectReason && <p className="mt-1 text-sm text-red-700">Reason: {o.rejectReason}</p>}
            {open === o.id && <div className="mt-3 rounded-xl bg-cream p-3 text-sm"><p>Customer: {o.customer.name}, {o.customer.phone}</p><p>Deliver to: {o.address}</p><p>Subtotal {inr(o.totals.subtotal)} · Delivery {inr(o.totals.delivery)} · Tax {inr(o.totals.tax)}</p></div>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn-outline py-1.5 text-sm" onClick={() => setOpen(open === o.id ? null : o.id)}>{open === o.id ? 'Hide details' : 'View details'}</button>
              {tab === 'new' && <>
                <button className="btn-primary py-1.5 text-sm" onClick={() => act(o.id, 'accept', null, 'Order accepted')}>Accept</button>
                <button className="btn-outline py-1.5 text-sm text-red-700" onClick={() => { setRejecting(o.id); setReason(REASONS[0]) }}>Reject</button>
              </>}
              {o.stage === 1 && !o.cancelled && <button className="btn-primary py-1.5 text-sm" onClick={() => act(o.id, 'prepare', null, 'Preparation started')}>Start preparing</button>}
              {o.stage === 2 && !o.ready && !o.cancelled && <button className="btn-primary py-1.5 text-sm" onClick={() => act(o.id, 'ready', null, 'Marked ready for pickup')}>Mark ready for pickup</button>}
              {o.stage === 2 && o.ready && <span className="self-center text-sm text-ink-soft">Waiting for a delivery partner</span>}
              {o.stage >= 3 && o.stage <= 5 && !o.cancelled && <span className="self-center text-sm text-ink-soft">Rider: {o.partner?.name}</span>}
            </div>
            {rejecting === o.id && (
              <form className="mt-3 flex flex-wrap items-end gap-2 rounded-xl bg-red-50 p-3" onSubmit={async (e) => { e.preventDefault(); await act(o.id, 'reject', reason, 'Order rejected'); setRejecting(null) }}>
                <label className="text-sm font-medium">Reason for rejecting
                  <select className="input mt-1" value={reason} onChange={(e) => setReason(e.target.value)}>{REASONS.map((r) => <option key={r}>{r}</option>)}</select>
                </label>
                <button className="btn-primary bg-red-700 py-2 text-sm">Confirm reject</button>
                <button type="button" className="btn-outline py-2 text-sm" onClick={() => setRejecting(null)}>Keep order</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
