import { Link } from 'react-router-dom'
import RestaurantCard from '../../components/restaurant/RestaurantCard'
import FoodCard from '../../components/food/FoodCard'
import EmptyState from '../../components/common/EmptyState'
import Spinner from '../../components/common/Spinner'
import useAsync from '../../hooks/useAsync'
import useFavorites from '../../hooks/useFavorites'
import useAddToCart from '../../hooks/useAddToCart'
import { searchRestaurants } from '../../services/restaurantService'

export default function Favorites() {
  const { fav, isFav, toggle } = useFavorites()
  const { add, dialog } = useAddToCart()
  const { loading, data } = useAsync(() => searchRestaurants({}), [])
  if (loading) return <Spinner />
  const restaurants = data.filter((r) => fav.restaurants.includes(r.id))
  const foods = data.flatMap((r) => r.items.map((i) => ({ item: i, restaurant: r }))).filter(({ item }) => fav.foods.includes(item.id))

  if (!restaurants.length && !foods.length)
    return <EmptyState title="No favourites yet" message="Tap the heart on a dish or restaurant to save it here." action={<Link className="btn-primary" to="/restaurants">Browse restaurants</Link>} />
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-extrabold">Your favourites</h1>
      {restaurants.length > 0 && <section aria-labelledby="fr"><h2 id="fr" className="mb-3 text-xl font-bold">Restaurants</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{restaurants.map((r) => <RestaurantCard key={r.id} r={r} />)}</ul></section>}
      {foods.length > 0 && <section aria-labelledby="ff"><h2 id="ff" className="mb-3 text-xl font-bold">Dishes</h2>
        <div className="grid gap-4 md:grid-cols-2">{foods.map(({ item, restaurant }) => <FoodCard key={item.id} item={item} restaurant={restaurant} onAdd={add} isFav={isFav('foods', item.id)} onToggleFav={() => toggle('foods', item.id)} note={restaurant.name} />)}</div></section>}
      {dialog}
    </div>
  )
}
