import { useState } from 'react'
import DataTable from '../../components/dashboard/DataTable'
import { restaurants } from '../../data/restaurants'
export default function AdminRestaurants() {
  const [suspended, setSuspended] = useState([])
  const toggle = (id) => setSuspended((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const cols = [{ key: 'name', label: 'Restaurant' }, { key: 'area', label: 'Area' }, { key: 'cuisines', label: 'Cuisines', render: (r) => r.cuisines.join(', ') }, { key: 'rating', label: 'Rating' },
    { key: 's', label: 'Status', render: (r) => (suspended.includes(r.id) ? 'Suspended' : 'Approved') },
    { key: 'a', label: 'Action', render: (r) => <button className="btn-outline py-1 text-sm" onClick={() => toggle(r.id)}>{suspended.includes(r.id) ? 'Reinstate' : 'Suspend'}</button> }]
  return <div className="space-y-4"><h1 className="text-3xl font-extrabold">Restaurants</h1><p className="text-sm text-ink-soft">Changes here are not saved yet (backend needed).</p><DataTable columns={cols} rows={restaurants} /></div>
}
