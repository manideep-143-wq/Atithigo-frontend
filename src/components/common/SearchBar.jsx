import { useState } from 'react'
import { Search } from 'lucide-react'
export default function SearchBar({ initial = '', onSearch, placeholder = 'Search food, restaurants or cuisines' }) {
  const [q, setQ] = useState(initial)
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch(q) }} className="flex gap-2">
      <label className="relative flex-1">
        <span className="sr-only">Search</span>
        <Search size={18} className="absolute left-4 top-3.5 text-ink-soft" aria-hidden />
        <input className="input pl-11" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} />
      </label>
      <button className="btn-primary">Search</button>
    </form>
  )
}
