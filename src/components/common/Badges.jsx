import { Clock, Star } from 'lucide-react'
export const Rating = ({ value }) => (
  <span className="inline-flex items-center gap-1 text-sm font-medium"><Star size={14} className="fill-brand text-brand" aria-hidden />{value}<span className="sr-only"> out of 5</span></span>
)
export const EtaBadge = ({ minutes, fast }) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${fast ? 'bg-green-100 text-green-800' : 'bg-ink/5'}`}>
    <Clock size={12} aria-hidden />~{minutes} min
  </span>
)
