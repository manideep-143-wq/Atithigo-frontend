import api, { USE_MOCK } from './api'
import { restaurants, totalEta } from '../data/restaurants'
import { getAllFoods, applyOpen } from './menuStore'

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))
const withExtras = (r) => ({ ...applyOpen(r), eta: totalEta(r), items: getAllFoods().filter((f) => f.restaurantId === r.id && f.available !== false) })

// Later this becomes: GET restaurants/?lat=..&lng=..&q=.. (Django + PostGIS does distance sorting).
export async function searchRestaurants({ q = '', category = '', veg = 'all', under30 = false, sort = 'distance', maxPrice = 0 } = {}) {
  if (!USE_MOCK) return (await api.get('restaurants/', { params: { q, category, veg, under30, sort, maxPrice } })).data
  await delay()
  const term = q.trim().toLowerCase()
  let list = restaurants.map(withExtras)

  if (term) list = list.filter((r) => [r.name, r.area, ...r.cuisines, ...r.items.flatMap((i) => [i.name, i.category])].some((t) => t.toLowerCase().includes(term)))
  if (category) list = list.filter((r) => r.cuisines.includes(category) || r.items.some((i) => i.category === category))
  if (veg === 'veg') list = list.filter((r) => r.items.some((i) => i.veg))
  if (veg === 'nonveg') list = list.filter((r) => r.items.some((i) => !i.veg))
  if (maxPrice) list = list.filter((r) => r.items.some((i) => i.price <= maxPrice))
  if (under30) list = list.filter((r) => r.open && r.eta <= 30)

  const sorters = { distance: (a, b) => a.distanceKm - b.distanceKm, rating: (a, b) => b.rating - a.rating, eta: (a, b) => a.eta - b.eta }
  return list.sort(sorters[sort] || sorters.distance)
}

export async function getRestaurant(id) {
  if (!USE_MOCK) return (await api.get(`restaurants/${id}/`)).data
  await delay()
  const r = restaurants.find((x) => x.id === Number(id))
  return r ? withExtras(r) : null
}
