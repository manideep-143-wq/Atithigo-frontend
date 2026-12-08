import DataTable from '../../components/dashboard/DataTable'
import PaymentStatus from '../../components/common/PaymentStatus'
import StatCard from '../../components/dashboard/StatCard'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { useNotify } from '../../context/NotificationContext'
import { getFailedPayments, PAYMENT_METHODS } from '../../services/paymentService'
import { listAllOrders, patchOrder } from '../../services/orderService'
import { fmtDate, inr } from '../../utils/format'

export default function AdminPayments() {
  const { notify } = useNotify()
  const [all, refresh] = usePolling(listAllOrders)
  if (!all) return <Spinner />
  const count = (s) => all.filter((o) => o.payment.status === s).length
  const refunds = all.filter((o) => o.payment.status === 'refund_pending')
  const label = (k) => PAYMENT_METHODS.find((m) => m.key === k)?.label
  const markRefunded = (o) => { patchOrder(o.id, (x) => ({ ...x, payment: { ...x.payment, status: 'refunded' } })); refresh(); notify('Refund marked as processed (demo)') }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Payments and refunds</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Completed" value={count('success')} /><StatCard label="Pending" value={count('pending')} /><StatCard label="Failed attempts" value={getFailedPayments().length} hint="No order is created for a failed payment" />
        <StatCard label="Refund pending" value={count('refund_pending')} /><StatCard label="Refunded" value={count('refunded')} />
      </div>
      <section><h2 className="mb-2 text-xl font-bold">Refund requests</h2>
        <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'a', label: 'Amount', render: (o) => inr(o.totals.total) }, { key: 'm', label: 'Method', render: (o) => label(o.payment.method) }, { key: 'x', label: 'Action', render: (o) => <button className="btn-primary py-1 text-sm" onClick={() => markRefunded(o)}>Mark refunded</button> }]} rows={refunds} empty="No refunds waiting." />
        <p className="mt-2 text-xs text-ink-soft">Demo only. A real refund would go through the payment gateway from the backend.</p></section>
      <section><h2 className="mb-2 text-xl font-bold">All payments</h2>
        <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'd', label: 'Date', render: (o) => fmtDate(o.createdAt) }, { key: 'a', label: 'Amount', render: (o) => inr(o.totals.total) }, { key: 'm', label: 'Method', render: (o) => label(o.payment.method) }, { key: 's', label: 'Status', render: (o) => <PaymentStatus status={o.payment.status} method={o.payment.method} /> }]} rows={all} empty="No payments yet." /></section>
    </div>
  )
}
