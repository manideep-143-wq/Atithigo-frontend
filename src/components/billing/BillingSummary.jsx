import { inr } from '../../utils/format'
export default function BillingSummary({ totals, coupon }) {
  const row = (label, value, cls = '') => <div className={`flex justify-between ${cls}`}><dt>{label}</dt><dd>{value}</dd></div>
  return (
    <dl className="space-y-2 text-sm">
      {row('Subtotal', inr(totals.subtotal))}
      {totals.discount > 0 && row(`Discount${coupon ? ` (${coupon})` : ''}`, `− ${inr(totals.discount)}`, 'text-green-700')}
      {row('Delivery charge', totals.delivery ? inr(totals.delivery) : 'Free')}
      {row(`Tax (${totals.taxPercent}%, configurable)`, inr(totals.tax))}
      <div className="flex justify-between border-t border-ink/10 pt-2 text-base font-bold"><dt>Total</dt><dd>{inr(totals.total)}</dd></div>
    </dl>
  )
}
