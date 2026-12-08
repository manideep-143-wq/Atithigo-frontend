import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchBar from '../../components/common/SearchBar'
import RestaurantCard from '../../components/restaurant/RestaurantCard'
import FoodCard from '../../components/food/FoodCard'
import MoodPicker from '../../components/food/MoodPicker'
import Spinner from '../../components/common/Spinner'
import useAsync from '../../hooks/useAsync'
import useFavorites from '../../hooks/useFavorites'
import useAddToCart from '../../hooks/useAddToCart'
import { searchRestaurants } from '../../services/restaurantService'
import { getRecommendations } from '../../services/recommendationService'
import { CATEGORIES } from '../../data/restaurants'

const OFFERS = [
  { code: 'WELCOME50', text: '50% off your first order, up to ₹100.' },
  { code: 'Referral', text: 'Invite a friend and both of you earn loyalty points.' },
]

export default function Home() {
  const navigate = useNavigate()
  const [mood, setMood] = useState('')
  const { isFav, toggle, fav } = useFavorites()
  const { add, dialog } = useAddToCart()

  const fast = useAsync(() => searchRestaurants({ under30: true, sort: 'eta' }), [])
  const popular = useAsync(() => searchRestaurants({ sort: 'rating' }), [])
  const recs = useAsync(() => (mood ? getRecommendations({ mood, favoriteFoodIds: fav.foods }) : Promise.resolve([])), [mood])

  return (
    <div className="space-y-14">
      <section className="pt-4 sm:pt-10">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">Cravings Meet Convenience.</h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">AtithiGo brings Hyderabad's favourite kitchens to your door. Tell us what you feel like and order in a few taps.</p>
        <div className="mt-6 max-w-2xl"><SearchBar onSearch={(q) => navigate(`/restaurants?q=${encodeURIComponent(q)}`)} /></div>
        <Link to="/restaurants" className="btn-outline mt-4">Find nearby food</Link>
      </section>

      <section aria-labelledby="cats">
        <h2 id="cats" className="mb-3 text-2xl font-bold">What are you craving?</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => <Link key={c} to={`/restaurants?category=${encodeURIComponent(c)}`} className="rounded-full bg-white px-4 py-2 font-medium shadow-card hover:bg-brand-soft">{c}</Link>)}
        </div>
      </section>

      <section aria-labelledby="mood">
        <h2 id="mood" className="mb-1 text-2xl font-bold">How are you feeling today?</h2>
        <p className="mb-3 text-sm text-ink-soft">Optional. Pick one and we'll suggest dishes. Nothing is detected or recorded without you choosing it.</p>
        <MoodPicker value={mood} onChange={setMood} />
        {mood && (
          <div className="mt-5">
            {recs.loading ? <Spinner /> : recs.data?.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {recs.data.map(({ item, restaurant, eta, reasons }) => (
                  <FoodCard key={item.id} item={item} restaurant={restaurant} onAdd={add}
                    isFav={isFav('foods', item.id)} onToggleFav={() => toggle('foods', item.id)}
                    note={`${restaurant.name} · ~${eta} min${reasons[0] ? ` · ${reasons[0]}` : ''}`} />
                ))}
              </div>
            ) : <p className="text-ink-soft">No open restaurants match that mood right now.</p>}
          </div>
        )}
      </section>

      <section aria-labelledby="fast">
        <div className="mb-1 flex items-end justify-between">
          <h2 id="fast" className="text-2xl font-bold">AtithiGo Fast Picks</h2>
          <Link to="/restaurants?under30=1" className="font-bold text-brand">See all</Link>
        </div>
        <p className="mb-4 text-sm text-ink-soft">Estimated delivery in 30 minutes or less. These are estimates and can change with traffic and kitchen load.</p>
        {fast.loading ? <Spinner /> : <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{fast.data.slice(0, 3).map((r) => <RestaurantCard key={r.id} r={r} />)}</ul>}
      </section>

      <section aria-labelledby="pop">
        <h2 id="pop" className="mb-4 text-2xl font-bold">Popular restaurants</h2>
        {popular.loading ? <Spinner /> : <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{popular.data.slice(0, 3).map((r) => <RestaurantCard key={r.id} r={r} />)}</ul>}
      </section>

      <section aria-labelledby="offers">
        <h2 id="offers" className="mb-4 text-2xl font-bold">Offers for you</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {OFFERS.map((o) => <div key={o.code} className="card border-l-4 border-brand p-5"><p className="font-bold">{o.code}</p><p className="text-ink-soft">{o.text}</p></div>)}
        </div>
      </section>

      <section aria-labelledby="why" className="grid gap-4 sm:grid-cols-3">
        <h2 id="why" className="sr-only">Why AtithiGo</h2>
        {[['Clear pricing', 'Delivery fee, tax and discounts are shown before you pay.'], ['Honest delivery times', 'We show an estimate broken into cooking, pickup and travel.'], ['Your choice', 'Mood suggestions and activity tracking only happen when you opt in.']].map(([t, d]) => (
          <div key={t} className="card p-5"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-ink-soft">{d}</p></div>
        ))}
      </section>
      {dialog}
    </div>
  )
}
