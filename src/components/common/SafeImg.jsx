import { useState } from 'react'
// Shows a plain tinted box if the image is missing or fails to load, so there are never broken-image icons.
export default function SafeImg({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) return <div role="img" aria-label={alt} className={`${className} grid place-items-center bg-brand-soft p-1 text-center text-xs text-ink-soft`}>{alt}</div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`${className} object-cover`} />
}
