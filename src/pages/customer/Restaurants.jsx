import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { trackEvent } from '../../services/activityService'
import SearchBar from '../../components/common/SearchBar'
import RestaurantCard from '../../components/restaurant/RestaurantCard'
import Spinner from '../../components/common/Spinner'
import EmptyState from '../../components/common/EmptyState'
import useAsync from '../../hooks/useAsync'
import { searchRestaurants } from '../../services/restaurantService'
import { CATEGORIES } from '../../data/restaurants'

export default function Restaurants() {
  const [params, setParams] = useSearchParams()
  const f = {
    q: params.get('q') || '', category: params.get('category') || '', veg: params.get('veg') || 'all',
    under30: params.get('under30') === '1', sort: params.get('sort') || 'distance', maxPrice: Number(params.get('maxPrice')) || 0,
  }
  const set = (key, value) => {
    const next = new URLSearchParams(params)
    value === '' || value === false || value === 'all' || value === 0 ? next.delete(key) : next.set(key, value === true ? '1' : value)
    setParams(next, { replace: true })
  }
  const { loading, error, data } = useAsync(() => searchRestaurants(f), [params.toString()])

  useEffect(() => { if (f.q) trackEvent('food_searched', { q: f.q }) }, [f.q]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <h1 className="mb-4 text-3xl font-extrabold">Restaurants near you</h1>
      <SearchBar key={f.q} initial={f.q} onSearch={(q) => set('q', q.trim())} />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button aria-pressed={f.under30} onClick={() => set('under30', !f.under30)}
          className={`rounded-full border px-4 py-2 font-bold ${f.under30 ? 'border-green-700 bg-green-700 text-white' : 'border-green-700 text-green-800'}`}>Under 30 minutes</button>

        <label className="text-sm font-medium">Type
          <select className="input ml-2 w-auto py-1.5" value={f.veg} onChange={(e) => set('veg', e.target.value)}>
            <option value="all">All</option><option value="veg">Vegetarian</option><option value="nonveg">Non-vegetarian</option>
          </select>
        </label>
        <label className="text-sm font-medium">Category
          <select className="input ml-2 w-auto py-1.5" value={f.category} onChange={(e) => set('category', e.target.value)}>
            <option value="">Any</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Dish price
          <select className="input ml-2 w-auto py-1.5" value={f.maxPrice} onChange={(e) => set('maxPrice', Number(e.target.value))}>
            <option value={0}>Any</option><option value={150}>Up to ₹150</option><option value={250}>Up to ₹250</option><option value={400}>Up to ₹400</option>
          </select>
        </label>
        <label className="text-sm font-medium">Sort by
          <select className="input ml-2 w-auto py-1.5" value={f.sort} onChange={(e) => set('sort', e.target.value)}>
            <option value="distance">Distance</option><option value="rating">Rating</option><option value="eta">Delivery time</option>
          </select>
        </label>
        {params.toString() && <button className="text-sm font-bold text-brand" onClick={() => setParams({}, { replace: true })}>Clear filters</button>}
      </div>
      <p className="mt-2 text-xs text-ink-soft">Delivery times are estimates: cooking + rider pickup + travel.</p>

      <div className="mt-6">
        {loading ? <div className="grid place-items-center py-16"><Spinner /></div>
          : error ? <EmptyState title="Could not load restaurants" message={error} />
          : data.length === 0 ? <EmptyState title="No restaurants found" message="Try removing a filter or searching for something else." />
          : <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{data.map((r) => <RestaurantCard key={r.id} r={r} />)}</ul>}
      </div>
    </div>
  )
}
