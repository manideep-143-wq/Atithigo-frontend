import { Link } from 'react-router-dom'
import EmptyState from '../../components/common/EmptyState'
import Spinner from '../../components/common/Spinner'
import PaymentStatus from '../../components/common/PaymentStatus'
import useAsync from '../../hooks/useAsync'
import { useAuth } from '../../context/AuthContext'
import { listOrders } from '../../services/orderService'
import { fmtDate, inr } from '../../utils/format'

export default function Invoices() {
  const { user } = useAuth()
  const { loading, data } = useAsync(() => listOrders(user.id), [])
  if (loading) return <Spinner />
  return (
    <div>
      <h1 className="mb-4 text-3xl font-extrabold">Your invoices</h1>
      {!data.length ? <EmptyState title="No invoices yet" message="An invoice is created each time you place an order." action={<Link className="btn-primary" to="/restaurants">Order food</Link>} /> : (
        <ul className="space-y-3">{data.map((o) => (
          <li key={o.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-bold">{o.invoiceNo}</p><p className="text-sm text-ink-soft">{o.restaurant.name} · {fmtDate(o.createdAt)}</p></div>
            <div className="flex items-center gap-3"><span className="font-bold">{inr(o.totals.total)}</span><PaymentStatus status={o.payment.status} method={o.payment.method} /><Link className="btn-outline py-1.5 text-sm" to={`/invoices/${o.id}`}>View</Link></div>
          </li>))}
        </ul>
      )}
    </div>
  )
}
