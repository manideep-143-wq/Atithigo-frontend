import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import SafeImg from '../common/SafeImg'
import VegMark from './VegMark'

export default function FoodCard({ item, restaurant, onAdd, isFav, onToggleFav, note }) {
  return (
    <article className="card flex gap-3 overflow-hidden p-3">
      <SafeImg src={item.image} alt={item.name} className="h-24 w-24 shrink-0 rounded-xl" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start gap-2">
          <VegMark veg={item.veg} />
          <Link to={`/food/${item.id}`} className="font-bold leading-tight hover:text-brand">{item.name}</Link>
          {onToggleFav && (
            <button className="ml-auto" onClick={onToggleFav} aria-pressed={isFav} aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}>
              <Heart size={18} className={isFav ? 'fill-brand text-brand' : ''} />
            </button>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{item.description}</p>
        {note && <p className="mt-1 text-xs text-green-800">{note}</p>}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-bold">₹{item.price}</span>
          <button className="btn-primary py-1 text-sm" onClick={() => onAdd(item, restaurant)} disabled={!restaurant.open}>{restaurant.open ? 'Add to cart' : 'Closed'}</button>
        </div>
      </div>
    </article>
  )
}
