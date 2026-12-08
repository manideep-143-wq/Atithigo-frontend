import api, { USE_MOCK } from './api'
import { restaurants } from '../data/restaurants'
import { getAllFoods, applyOpen } from './menuStore'

export async function getFood(id) {
  if (!USE_MOCK) return (await api.get(`foods/${id}/`)).data
  await new Promise((r) => setTimeout(r, 200))
  const item = getAllFoods().find((f) => f.id === Number(id) && f.available !== false)
  if (!item) return null
  return { ...item, restaurant: applyOpen(restaurants.find((r) => r.id === item.restaurantId)) }
}
