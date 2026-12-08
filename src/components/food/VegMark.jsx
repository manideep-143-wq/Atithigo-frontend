export default function VegMark({ veg }) {
  const c = veg ? 'border-green-600 text-green-600' : 'border-red-600 text-red-600'
  return <span title={veg ? 'Vegetarian' : 'Non-vegetarian'} className={`inline-grid h-4 w-4 place-items-center border-2 ${c}`}><span className="sr-only">{veg ? 'Vegetarian' : 'Non-vegetarian'}</span><span aria-hidden className="h-2 w-2 rounded-full bg-current" /></span>
}
