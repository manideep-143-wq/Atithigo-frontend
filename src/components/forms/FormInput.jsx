export default function FormInput({ label, error, id, ...props }) {
  const eid = `${id}-err`
  return (
    <label className="block text-sm font-medium" htmlFor={id}>{label}
      <input id={id} className="input mt-1" aria-invalid={!!error} aria-describedby={error ? eid : undefined} {...props} />
      {error && <span id={eid} role="alert" className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}
