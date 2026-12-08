import { useState } from 'react'
import { LocateFixed, X } from 'lucide-react'
import { SAMPLE_AREAS, useLocationCtx } from '../../context/LocationContext'

const SAVED = [{ label: 'Home', value: 'Madhapur' }, { label: 'Work', value: 'Gachibowli' }] // demo saved addresses

export default function LocationSelector({ onClose }) {
  const { error, detect, chooseManual } = useLocationCtx()
  const [text, setText] = useState('')
  const pick = (area) => { chooseManual(area); onClose() }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-labelledby="loc-title">
      <div className="card w-full max-w-md p-6">
        <div className="flex items-center justify-between">
          <h2 id="loc-title" className="text-xl font-bold">Choose delivery location</h2>
          <button onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <button className="btn-primary mt-4 w-full" onClick={async () => (await detect()) && onClose()}><LocateFixed size={18} />Use my current location</button>
        {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}

        <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); text.trim() && pick(text.trim()) }}>
          <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type an area or address" aria-label="Manual address" />
          <button className="btn-outline">Set</button>
        </form>

        <p className="mt-4 text-sm font-bold">Saved addresses</p>
        <div className="mt-2 flex gap-2">{SAVED.map((s) => <button key={s.label} className="btn-outline py-1.5 text-sm" onClick={() => pick(s.value)}>{s.label} · {s.value}</button>)}</div>

        <p className="mt-4 text-sm font-bold">Popular areas</p>
        <div className="mt-2 flex flex-wrap gap-2">{SAMPLE_AREAS.map((a) => <button key={a} className="rounded-full bg-brand-soft px-3 py-1 text-sm hover:bg-brand/20" onClick={() => pick(a)}>{a}</button>)}</div>
      </div>
    </div>
  )
}
