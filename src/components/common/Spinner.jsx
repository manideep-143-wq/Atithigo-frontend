export default function Spinner({ label = 'Loading' }) {
  return <div role="status" aria-label={label} className="h-8 w-8 animate-spin rounded-full border-4 border-brand-soft border-t-brand" />
}
