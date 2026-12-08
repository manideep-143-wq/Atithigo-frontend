export default function EmptyState({ title, message, action }) {
  return (
    <div className="card mx-auto max-w-md p-8 text-center">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 text-ink-soft">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
