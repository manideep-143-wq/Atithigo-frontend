import { restaurants, totalEta } from '../data/restaurants'
import { getAllFoods, applyOpen } from './menuStore'

export const MOODS = [
  { key: 'hungry',  label: 'Hungry' },
  { key: 'hurry',   label: 'In a hurry' },
  { key: 'spicy',   label: 'Craving spicy food' },
  { key: 'comfort', label: 'Want comfort food' },
  { key: 'healthy', label: 'Looking for healthy food' },
  { key: 'sweet',   label: 'Want something sweet' },
]

// Simple rule-based scoring. The person chooses the mood themselves; nothing is detected.
// Later: replace the body with an API call to an AI/ML backend.
export async function getRecommendations({ mood, favoriteFoodIds = [], pastCategories = [] }) {
  const scored = getAllFoods()
    .filter((f) => f.available !== false && (f.mood || []).includes(mood))
    .map((item) => ({ item, restaurant: applyOpen(restaurants.find((r) => r.id === item.restaurantId)) }))
    .filter(({ restaurant }) => restaurant.open)
    .map(({ item, restaurant }) => {
      const eta = totalEta(restaurant)
      const reasons = []
      let score = 10 + restaurant.rating - restaurant.distanceKm * 0.3 - eta * 0.05
      reasons.push('Matches your mood')
      if (mood === 'hurry' && eta <= 30) { score += 5; reasons.push(`Ready in about ${eta} min`) }
      if (favoriteFoodIds.includes(item.id)) { score += 3; reasons.push('One of your favourites') }
      if (pastCategories.includes(item.category)) { score += 2; reasons.push('You ordered this type before') }
      return { item, restaurant, eta, score, reasons }
    })
    .sort((a, b) => b.score - a.score)
  return scored.slice(0, 6)
}
