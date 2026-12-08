import DataTable from '../../components/dashboard/DataTable'
import { partners } from '../../data/adminSamples'
export default function AdminPartners() {
  return <div className="space-y-4"><h1 className="text-3xl font-extrabold">Delivery partners</h1><p className="text-sm text-ink-soft">Sample partners.</p>
    <DataTable columns={[{ key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' }, { key: 'vehicle', label: 'Vehicle' }, { key: 'deliveries', label: 'Deliveries' }, { key: 'online', label: 'Status', render: (p) => (p.online ? 'Online' : 'Offline') }]} rows={partners} /></div>
}
