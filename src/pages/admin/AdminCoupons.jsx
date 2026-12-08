import { useState } from 'react'
import DataTable from '../../components/dashboard/DataTable'
import FormInput from '../../components/forms/FormInput'
import { useNotify } from '../../context/NotificationContext'
import { getCoupons, saveCoupons } from '../../services/couponStore'

export default function AdminCoupons() {
  const { notify } = useNotify()
  const [coupons, setCoupons] = useState(getCoupons)
  const [f, setF] = useState({ code: '', value: '', max: '' })
  const [err, setErr] = useState({})
  const commit = (c) => { saveCoupons(c); setCoupons(c) }
  const rows = Object.entries(coupons).map(([code, c]) => ({ id: code, code, ...c }))

  const add = (e) => {
    e.preventDefault()
    const code = f.code.trim().toUpperCase(), errs = {}
    if (!/^[A-Z0-9]{4,12}$/.test(code)) errs.code = 'Use 4 to 12 letters or numbers.'
    else if (coupons[code]) errs.code = 'This code already exists.'
    if (!(Number(f.value) > 0 && Number(f.value) <= 100)) errs.value = 'Enter a percent from 1 to 100.'
    if (!(Number(f.max) > 0)) errs.max = 'Enter the maximum discount in ₹.'
    setErr(errs)
    if (Object.keys(errs).length) return
    commit({ ...coupons, [code]: { type: 'percent', value: Number(f.value), max: Number(f.max), label: `${f.value}% off, up to ₹${f.max}`, active: true } })
    setF({ code: '', value: '', max: '' }); notify('Coupon created')
  }
  const cols = [{ key: 'code', label: 'Code' }, { key: 'label', label: 'Offer' }, { key: 's', label: 'Status', render: (c) => (c.active === false ? 'Disabled' : 'Active') },
    { key: 'a', label: 'Action', render: (c) => <button className="btn-outline py-1 text-sm" onClick={() => commit({ ...coupons, [c.code]: { ...coupons[c.code], active: c.active === false } })}>{c.active === false ? 'Enable' : 'Disable'}</button> }]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Coupons</h1>
      <DataTable columns={cols} rows={rows} />
      <form onSubmit={add} noValidate className="card max-w-md space-y-3 p-5">
        <h2 className="text-xl font-bold">New coupon</h2>
        <FormInput id="cc" label="Code" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} error={err.code} />
        <FormInput id="cv" label="Discount (%)" type="number" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} error={err.value} />
        <FormInput id="cm" label="Maximum discount (₹)" type="number" value={f.max} onChange={(e) => setF({ ...f, max: e.target.value })} error={err.max} />
        <button className="btn-primary">Create coupon</button>
      </form>
    </div>
  )
}
