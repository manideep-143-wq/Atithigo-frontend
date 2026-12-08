import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { trackEvent } from '../../services/activityService'
import { Link, useParams } from 'react-router-dom'
import { Clock, MapPin } from 'lucide-react'
import SafeImg from '../../components/common/SafeImg'
import { Rating, EtaBadge } from '../../components/common/Badges'
import FoodCard from '../../components/food/FoodCard'
import Spinner from '../../components/common/Spinner'
import EmptyState from '../../components/common/EmptyState'
import useAsync from '../../hooks/useAsync'
import useFavorites from '../../hooks/useFavorites'
import useAddToCart from '../../hooks/useAddToCart'
import { getRestaurant } from '../../services/restaurantService'

export default function RestaurantDetail() {
  const { id } = useParams()
  const { loading, error, data: r } = useAsync(() => getRestaurant(id), [id])
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const { isFav, toggle } = useFavorites()
  const { add, dialog } = useAddToCart()
  useEffect(() => { if (r) trackEvent('restaurant_viewed', { restaurantId: r.id }) }, [r?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <div className="grid place-items-center py-20"><Spinner /></div>
  if (error || !r) return <EmptyState title="Restaurant not found" message={error || 'This restaurant does not exist.'} action={<Link className="btn-primary" to="/restaurants">Browse restaurants</Link>} />

  const cats = ['All', ...new Set(r.items.map((i) => i.category))]
  const items = r.items.filter((i) => (cat === 'All' || i.category === cat) && (i.name + i.description).toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <SafeImg src={r.image} alt={r.name} className="h-48 w-full rounded-2xl sm:h-64" />
      <div className="mt-4 flex flex-wrap items-start gap-4">
        <div>
          <div className="flex items-center gap-3"><h1 className="text-3xl font-extrabold">{r.name}</h1>
            <button onClick={() => toggle('restaurants', r.id)} aria-pressed={isFav('restaurants', r.id)} aria-label={isFav('restaurants', r.id) ? 'Remove from favourites' : 'Add to favourites'}><Heart className={isFav('restaurants', r.id) ? 'fill-brand text-brand' : ''} /></button></div>
          <p className="text-ink-soft">{r.cuisines.join(', ')}</p>
          <p className="mt-1 flex items-center gap-1 text-sm"><MapPin size={14} />{r.area}, Hyderabad · {r.distanceKm} km away</p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <Rating value={r.rating} />
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${r.open ? 'bg-green-100 text-green-800' : 'bg-ink text-white'}`}>{r.open ? 'Open now' : 'Closed now'}</span>
          <EtaBadge minutes={r.eta} fast={r.open && r.eta <= 30} />
          <span className="text-sm">₹{r.deliveryFee} delivery</span>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1 text-xs text-ink-soft"><Clock size={12} />Estimate: {r.prepMin} min cooking + {r.pickupMin} min rider pickup + {r.travelMin} min travel.</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input className="input max-w-xs" placeholder="Search this menu" aria-label="Search menu" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="flex flex-wrap gap-2">{cats.map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${cat === c ? 'bg-ink text-white' : 'bg-white shadow-card'}`}>{c}</button>
        ))}</div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((i) => <FoodCard key={i.id} item={i} restaurant={r} onAdd={add} isFav={isFav('foods', i.id)} onToggleFav={() => toggle('foods', i.id)} />)}
      </div>
      {items.length === 0 && <p className="mt-6 text-ink-soft">No dishes match your search.</p>}
      {dialog}
    </div>
  )
}
