import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import OrderTimeline from '../../components/tracking/OrderTimeline'
import EmptyState from '../../components/common/EmptyState'
import Spinner from '../../components/common/Spinner'
import { useAuth } from '../../context/AuthContext'
import { ORDER_STAGES, advanceStage, getOrder } from '../../services/orderService'

export default function Track() {
  const { id } = useParams()
  const { user } = useAuth()
  const [o, setO] = useState(undefined)
  const [auto, setAuto] = useState(false)
  useEffect(() => { getOrder(id).then(setO); const t = setInterval(() => getOrder(id).then(setO), 3000); return () => clearInterval(t) }, [id])

  const next = useCallback(async () => setO(await advanceStage(id)), [id])
  // DEMO: moves the order forward every 8 seconds. Real mode: Django Channels WebSocket pushes updates.
  useEffect(() => {
    if (!auto || !o || o.cancelled || o.stage >= 6) return
    const t = setTimeout(next, 8000)
    return () => clearTimeout(t)
  }, [o, next, auto])

  if (o === undefined) return <div className="grid place-items-center py-20"><Spinner /></div>
  if (!o || o.userId !== user.id) return <EmptyState title="Order not found" message="We could not find this order." action={<Link className="btn-primary" to="/orders">Your orders</Link>} />

  const done = o.stage >= 6
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Track order</h1>
        <p className="text-ink-soft">{o.id} · {o.restaurant.name}</p>
      </div>
      <p className="rounded-xl bg-amber-50 p-3 text-sm">Demo tracking: status changes are simulated and not from a real rider or GPS.</p>

      <div className="card p-5">
        <p className="mb-4 text-lg font-bold">{o.cancelled ? 'Cancelled' : ORDER_STAGES[o.stage]}</p>
        <OrderTimeline stage={o.stage} cancelled={o.cancelled} />
        {!o.cancelled && !done && (
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button className="btn-outline" onClick={next}>Next step (demo)</button>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />Auto-simulate every 8 seconds</label>
          </div>
        )}
        {!o.cancelled && !done && <p className="mt-2 text-xs text-ink-soft">Or let the restaurant and delivery dashboards move this order. This page refreshes by itself.</p>}
      </div>

      <div className="card grid h-40 place-items-center bg-brand-soft text-ink-soft"><span className="flex items-center gap-2"><MapPin size={18} />Map placeholder: live map arrives with the backend</span></div>

      {o.partner && (
        <div className="card flex items-center justify-between p-5">
          <div><p className="text-sm text-ink-soft">Delivery partner (sample)</p><p className="font-bold">{o.partner.name}</p><p className="text-sm">{o.partner.vehicle}</p></div>
          <span className="btn-outline" aria-label="Calling is disabled in demo"><Phone size={16} />Call</span>
        </div>
      )}
      <div className="flex gap-2"><Link className="btn-outline" to={`/orders/${o.id}`}>Order details</Link><Link className="btn-outline" to="/contact">Contact support</Link></div>
    </div>
  )
}
