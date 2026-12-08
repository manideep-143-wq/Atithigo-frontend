import { Link, useParams } from 'react-router-dom'
import { Printer } from 'lucide-react'
import InvoiceView from '../../components/billing/InvoiceView'
import EmptyState from '../../components/common/EmptyState'
import Spinner from '../../components/common/Spinner'
import useAsync from '../../hooks/useAsync'
import { useAuth } from '../../context/AuthContext'
import { getOrder } from '../../services/orderService'

export default function InvoicePage() {
  const { orderId } = useParams()
  const { user } = useAuth()
  const { loading, data: o } = useAsync(() => getOrder(orderId), [orderId])
  if (loading) return <div className="grid place-items-center py-20"><Spinner /></div>
  if (!o || o.userId !== user.id) return <EmptyState title="Invoice not found" message="We could not find this invoice." action={<Link className="btn-primary" to="/invoices">All invoices</Link>} />
  return (
    <div>
      <div className="mx-auto mb-4 flex max-w-2xl flex-wrap justify-between gap-2 print:hidden">
        <Link className="btn-outline" to="/invoices">All invoices</Link>
        <button className="btn-primary" onClick={() => window.print()}><Printer size={16} />Print / Save as PDF</button>
      </div>
      <InvoiceView order={o} />
    </div>
  )
}
