const MAP = {
  success: ['Paid (demo)', 'bg-green-100 text-green-800'], pending: ['Pending', 'bg-amber-100 text-amber-800'],
  failed: ['Failed', 'bg-red-100 text-red-800'], refund_pending: ['Refund pending', 'bg-blue-100 text-blue-800'], refunded: ['Refunded', 'bg-blue-100 text-blue-800'],
}
export default function PaymentStatus({ status, method }) {
  const [label, cls] = MAP[status] || MAP.pending
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${cls}`}>{method === 'cod' && status === 'pending' ? 'Pay on delivery' : label}</span>
}
