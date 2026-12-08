import { Minus, Plus, Trash2 } from 'lucide-react'
import SafeImg from '../common/SafeImg'
import VegMark from '../food/VegMark'
import { inr } from '../../utils/format'

export default function CartItem({ item, onQty, onRemove }) {
  return (
    <li className="flex gap-3 py-4">
      <SafeImg src={item.image} alt={item.name} className="h-16 w-16 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2"><VegMark veg={item.veg} /><p className="font-bold leading-tight">{item.name}</p></div>
        {item.note && <p className="text-xs text-ink-soft">Note: {item.note}</p>}
        <div className="mt-2 flex items-center gap-3">
          <div className="flex items-center rounded-full border border-ink/20">
            <button className="p-1.5" onClick={() => onQty(item.id, -1)} aria-label={`Decrease ${item.name}`}><Minus size={14} /></button>
            <span className="w-6 text-center text-sm font-bold" aria-live="polite">{item.qty}</span>
            <button className="p-1.5" onClick={() => onQty(item.id, 1)} aria-label={`Increase ${item.name}`}><Plus size={14} /></button>
          </div>
          <button className="text-ink-soft hover:text-red-600" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button>
        </div>
      </div>
      <p className="font-bold">{inr(item.price * item.qty)}</p>
    </li>
  )
}
