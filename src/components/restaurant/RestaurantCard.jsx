import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import SafeImg from '../common/SafeImg'
import { Rating, EtaBadge } from '../common/Badges'
import useFavorites from '../../hooks/useFavorites'

export default function RestaurantCard({ r }) {
  const { isFav, toggle } = useFavorites()
  const fav = isFav('restaurants', r.id)
  return (
    <li className="card relative overflow-hidden">
      <Link to={`/restaurant/${r.id}`} className="block">
        <div className="relative">
          <SafeImg src={r.image} alt={r.name} className={`h-40 w-full ${r.open ? '' : 'grayscale'}`} />
          {!r.open && <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">Closed now</span>}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold">{r.name}</h3>
          <p className="text-sm text-ink-soft">{r.cuisines.join(', ')} · {r.area}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Rating value={r.rating} />
            <EtaBadge minutes={r.eta} fast={r.open && r.eta <= 30} />
            <span className="text-sm">{r.distanceKm} km</span>
            <span className="ml-auto text-sm text-ink-soft">₹{r.deliveryFee} delivery</span>
          </div>
        </div>
      </Link>
      <button onClick={() => toggle('restaurants', r.id)} aria-pressed={fav} aria-label={fav ? `Remove ${r.name} from favourites` : `Add ${r.name} to favourites`}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-card"><Heart size={18} className={fav ? 'fill-brand text-brand' : ''} /></button>
    </li>
  )
}
