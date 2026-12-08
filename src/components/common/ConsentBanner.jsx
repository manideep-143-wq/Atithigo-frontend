import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, setConsent } from '../../services/activityService'

export default function ConsentBanner() {
  const [c, setC] = useState(getConsent)
  useEffect(() => { const h = () => setC(getConsent()); window.addEventListener('atithigo-consent', h); return () => window.removeEventListener('atithigo-consent', h) }, [])
  if (c) return null
  return (
    <div role="region" aria-label="Privacy choice" className="fixed inset-x-0 bottom-0 z-40 p-3">
      <div className="card mx-auto flex max-w-3xl flex-wrap items-center gap-3 p-4 text-sm">
        <p className="flex-1">May we remember what you view, search and order to improve suggestions? You can change this any time in your <Link className="font-bold text-brand" to="/profile">profile</Link>.</p>
        <button className="btn-outline py-1.5" onClick={() => setConsent('denied')}>No thanks</button>
        <button className="btn-primary py-1.5" onClick={() => setConsent('granted')}>Allow</button>
      </div>
    </div>
  )
}
