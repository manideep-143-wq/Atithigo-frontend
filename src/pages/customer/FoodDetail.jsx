import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus } from 'lucide-react'
import SafeImg from '../../components/common/SafeImg'
import VegMark from '../../components/food/VegMark'
import Spinner from '../../components/common/Spinner'
import EmptyState from '../../components/common/EmptyState'
import useAsync from '../../hooks/useAsync'
import useFavorites from '../../hooks/useFavorites'
import useAddToCart from '../../hooks/useAddToCart'
import { getFood } from '../../services/foodService'

export default function FoodDetail() {
  const { id } = useParams()
  const { loading, error, data: f } = useAsync(() => getFood(id), [id])
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const { isFav, toggle } = useFavorites()
  const { add, dialog } = useAddToCart()

  if (loading) return <div className="grid place-items-center py-20"><Spinner /></div>
  if (error || !f) return <EmptyState title="Dish not found" message={error || 'This dish does not exist.'} action={<Link className="btn-primary" to="/restaurants">Browse restaurants</Link>} />

  const addMany = () => add({ ...f, note }, f.restaurant, qty)

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <SafeImg src={f.image} alt={f.name} className="h-72 w-full rounded-2xl md:h-96" />
      <div>
        <div className="flex items-center gap-2"><VegMark veg={f.veg} /><span className="text-sm text-ink-soft">{f.category}</span></div>
        <h1 className="mt-1 text-3xl font-extrabold">{f.name}</h1>
        <p className="mt-1 text-sm">from <Link className="font-bold text-brand" to={`/restaurant/${f.restaurant.id}`}>{f.restaurant.name}</Link></p>
        <p className="mt-3 text-ink-soft">{f.description}</p>
        <p className="mt-4 text-2xl font-bold">₹{f.price}</p>

        <label className="mt-4 block text-sm font-medium">Special instructions (optional)
          <input className="input mt-1" maxLength={120} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. less spicy" />
        </label>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-full border border-ink/20 bg-white">
            <button className="p-2.5" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
            <span className="w-8 text-center font-bold" aria-live="polite">{qty}</span>
            <button className="p-2.5" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity"><Plus size={16} /></button>
          </div>
          <button className="btn-primary" onClick={addMany} disabled={!f.restaurant.open}>{f.restaurant.open ? `Add to cart · ₹${f.price * qty}` : 'Restaurant closed'}</button>
          <button className="btn-outline" aria-pressed={isFav('foods', f.id)} onClick={() => toggle('foods', f.id)}>
            <Heart size={18} className={isFav('foods', f.id) ? 'fill-brand text-brand' : ''} />{isFav('foods', f.id) ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
      {dialog}
    </div>
  )
}
