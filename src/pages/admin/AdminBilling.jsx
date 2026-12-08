import { useState } from 'react'
import StatCard from '../../components/dashboard/StatCard'
import ChartNote from '../../components/dashboard/ChartNote'
import DataTable from '../../components/dashboard/DataTable'
import { LineCard } from '../../components/dashboard/Charts'
import FormInput from '../../components/forms/FormInput'
import Spinner from '../../components/common/Spinner'
import usePolling from '../../hooks/usePolling'
import { useNotify } from '../../context/NotificationContext'
import { getBillingConfig, saveBillingConfig } from '../../config/billingConfig'
import { getFailedPayments } from '../../services/paymentService'
import { listAllOrders } from '../../services/orderService'
import { SETTLEMENTS, dayKey, financeRows, lastDays, sumRows } from '../../services/analyticsService'
import { inr } from '../../utils/format'

export default function AdminBilling() {
  const { notify } = useNotify()
  const [all] = usePolling(listAllOrders)
  const days = lastDays(7)
  const [from, setFrom] = useState(days[0])
  const [to, setTo] = useState(days[6])
  const [cfg, setCfg] = useState(() => { const c = getBillingConfig(); return { taxPercent: String(c.taxPercent), commissionPercent: String(c.commissionPercent) } })
  const [err, setErr] = useState({})
  if (!all) return <Spinner />

  const rows = financeRows(all, { from, to })
  const t = sumRows(rows)
  const inRange = all.filter((o) => dayKey(o.createdAt) >= from && dayKey(o.createdAt) <= to)
  const n = (s) => inRange.filter((o) => o.payment.status === s).length
  const failed = getFailedPayments().filter((p) => dayKey(p.at) >= from && dayKey(p.at) <= to).length

  const saveCfg = (e) => {
    e.preventDefault()
    const errs = {}
    ;['taxPercent', 'commissionPercent'].forEach((k) => { const v = Number(cfg[k]); if (cfg[k] === '' || isNaN(v) || v < 0 || v > 100) errs[k] = 'Enter a number from 0 to 100.' })
    setErr(errs)
    if (Object.keys(errs).length) return
    saveBillingConfig(cfg); notify('Billing settings saved. New orders use them.')
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Billing and finance</h1>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-sm font-medium">From<input type="date" className="input mt-1" value={from} max={to} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="text-sm font-medium">To<input type="date" className="input mt-1" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total order value" value={inr(t.gross)} /><StatCard label="Commission revenue" value={inr(t.commission)} />
        <StatCard label="Restaurant sales (food)" value={inr(t.net + t.commission)} /><StatCard label="Restaurant payable (net)" value={inr(t.net)} />
        <StatCard label="Payments completed" value={n('success')} /><StatCard label="Payments pending" value={n('pending')} />
        <StatCard label="Payments failed" value={failed} /><StatCard label="Refunds (pending / done)" value={`${n('refund_pending')} / ${n('refunded')}`} />
      </div>
      <ChartNote />
      <LineCard title="Order value and commission" data={rows} xKey="label" lines={[['gross', 'Order value'], ['commission', 'Commission']]} currency />

      <section className="card max-w-md p-5">
        <h2 className="mb-1 text-xl font-bold">Billing settings</h2>
        <p className="mb-3 text-sm text-ink-soft">Demo values. Check the correct tax and commission rules before real use.</p>
        <form onSubmit={saveCfg} noValidate className="space-y-3">
          <FormInput id="tax" label="Tax on food (%)" type="number" step="0.1" value={cfg.taxPercent} onChange={(e) => setCfg({ ...cfg, taxPercent: e.target.value })} error={err.taxPercent} />
          <FormInput id="comm" label="Platform commission (%)" type="number" step="0.1" value={cfg.commissionPercent} onChange={(e) => setCfg({ ...cfg, commissionPercent: e.target.value })} error={err.commissionPercent} />
          <button className="btn-primary">Save settings</button>
        </form>
      </section>

      <section><h2 className="mb-2 text-xl font-bold">Restaurant settlements (sample)</h2>
        <DataTable rowKey="ref" columns={[{ key: 'ref', label: 'Reference' }, { key: 'period', label: 'Period' }, { key: 'amount', label: 'Amount', render: (r) => (r.amount ? inr(r.amount) : '—') }, { key: 'status', label: 'Status' }]} rows={SETTLEMENTS} /></section>
    </div>
  )
}
