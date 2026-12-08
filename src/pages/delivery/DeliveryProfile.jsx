import { DEMO_PARTNER } from '../../services/orderService'
import { useRiderOnline } from './riderState'
export default function DeliveryProfile() {
  const [online, setOnline] = useRiderOnline()
  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-3xl font-extrabold">Profile</h1>
      <div className="card space-y-2 p-5 text-sm"><p><b>Name:</b> {DEMO_PARTNER.name}</p><p><b>Phone:</b> {DEMO_PARTNER.phone}</p><p><b>Vehicle:</b> {DEMO_PARTNER.vehicle}</p><p className="text-ink-soft">Sample details. Editing needs the backend.</p></div>
      <label className="card flex items-center justify-between p-5 font-medium">Available for deliveries<input type="checkbox" className="h-5 w-5" checked={online} onChange={(e) => setOnline(e.target.checked)} /></label>
    </div>
  )
}
