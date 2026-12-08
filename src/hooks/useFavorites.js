import { useEffect, useState } from 'react'

const KEY = 'atithigo_favorites'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { foods: [], restaurants: [] } } catch { return { foods: [], restaurants: [] } } }

// Always reads the latest saved value before changing it, and tells every other component using favourites to refresh.
export default function useFavorites() {
  const [fav, setFav] = useState(read)
  useEffect(() => { const h = () => setFav(read()); window.addEventListener('atithigo-fav', h); return () => window.removeEventListener('atithigo-fav', h) }, [])
  const toggle = (type, id) => {
    const cur = read()
    const next = { ...cur, [type]: cur[type].includes(id) ? cur[type].filter((x) => x !== id) : [...cur[type], id] }
    localStorage.setItem(KEY, JSON.stringify(next))
    window.dispatchEvent(new Event('atithigo-fav'))
  }
  const isFav = (type, id) => fav[type].includes(id)
  return { fav, toggle, isFav }
}
