import { useEffect } from 'react'
export default function ConfirmDialog({ title, message, confirmLabel = 'Confirm', onConfirm, onCancel }) {
  useEffect(() => { const h = (e) => e.key === 'Escape' && onCancel(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [onCancel])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-labelledby="cd-title">
      <div className="card w-full max-w-sm p-6">
        <h2 id="cd-title" className="text-xl font-bold">{title}</h2>
        <p className="mt-2 text-ink-soft">{message}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button className="btn-outline" onClick={onCancel}>Cancel</button>
          <button className="btn-primary" onClick={onConfirm} autoFocus>{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
