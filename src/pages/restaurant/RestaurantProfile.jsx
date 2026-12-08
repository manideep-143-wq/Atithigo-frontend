import { useState } from 'react'
import { restaurants } from '../../data/restaurants'
import { applyOpen, setRestaurantOpen } from '../../services/menuStore'
import { useNotify } from '../../context/NotificationContext'
import { DEMO_RESTAURANT_ID } from './constants'

export default function RestaurantProfile() {
  const { notify } = useNotify()
  const r = restaurants.find((x) => x.id === DEMO_RESTAURANT_ID)
  const [open, setOpen] = useState(applyOpen(r).open)
  const change = (v) => { setOpen(v); setRestaurantOpen(r.id, v); notify(v ? 'You are now open for orders' : 'You are now closed to new orders') }
  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-3xl font-extrabold">Restaurant profile</h1>
      <div className="card space-y-2 p-5 text-sm">
        <p><b>Name:</b> {r.name}</p><p><b>Area:</b> {r.area}, Hyderabad</p><p><b>Cuisines:</b> {r.cuisines.join(', ')}</p><p><b>Delivery fee:</b> ₹{r.deliveryFee}</p>
        <p className="text-ink-soft">Profile editing needs the backend. Opening and closing works now.</p>
      </div>
      <label className="card flex items-center justify-between p-5 font-medium">
        <span>Accepting orders<span className="block text-sm font-normal text-ink-soft">Customers see you as {open ? 'open' : 'closed'}.</span></span>
        <input type="checkbox" className="h-5 w-5" checked={open} onChange={(e) => change(e.target.checked)} />
      </label>
    </div>
  )
}
