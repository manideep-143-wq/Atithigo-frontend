import { Check } from 'lucide-react'
import { ORDER_STAGES } from '../../services/orderService'
export default function OrderTimeline({ stage, cancelled }) {
  if (cancelled) return <p className="rounded-xl bg-red-50 p-3 font-medium text-red-800">This order was cancelled.</p>
  return (
    <ol className="space-y-4" aria-label="Order progress">
      {ORDER_STAGES.map((label, i) => {
        const done = i < stage, current = i === stage
        return (
          <li key={label} className="flex items-center gap-3" aria-current={current ? 'step' : undefined}>
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${done ? 'bg-green-600 text-white' : current ? 'bg-brand text-white' : 'bg-ink/10'}`}>{done ? <Check size={14} /> : i + 1}</span>
            <span className={current ? 'font-bold' : done ? '' : 'text-ink-soft'}>{label}</span>
          </li>
        )
      })}
    </ol>
  )
}
