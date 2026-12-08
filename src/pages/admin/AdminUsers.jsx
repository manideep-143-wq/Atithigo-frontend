import { useState } from 'react'
import DataTable from '../../components/dashboard/DataTable'
import { customers as seed } from '../../data/adminSamples'
export default function AdminUsers() {
  const [list, setList] = useState(seed)
  const [q, setQ] = useState('')
  const rows = list.filter((c) => (c.name + c.email).toLowerCase().includes(q.toLowerCase()))
  const cols = [{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'orders', label: 'Orders' }, { key: 'joined', label: 'Joined' },
    { key: 'status', label: 'Status', render: (c) => (c.blocked ? 'Blocked' : 'Active') },
    { key: 'a', label: 'Action', render: (c) => <button className="btn-outline py-1 text-sm" onClick={() => setList(list.map((x) => (x.id === c.id ? { ...x, blocked: !x.blocked } : x)))}>{c.blocked ? 'Unblock' : 'Block'}</button> }]
  return (<div className="space-y-4"><h1 className="text-3xl font-extrabold">Customers</h1><p className="text-sm text-ink-soft">Sample customers. Changes reset on refresh until the backend exists.</p>
    <input className="input max-w-xs" placeholder="Search customers" aria-label="Search customers" value={q} onChange={(e) => setQ(e.target.value)} /><DataTable columns={cols} rows={rows} empty="No customers match." /></div>)
}
