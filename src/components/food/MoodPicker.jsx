import { MOODS } from '../../services/recommendationService'
export default function MoodPicker({ value, onChange }) {
  return (
    <div role="group" aria-label="How are you feeling today" className="flex flex-wrap gap-2">
      {MOODS.map((m) => (
        <button key={m.key} aria-pressed={value === m.key} onClick={() => onChange(value === m.key ? '' : m.key)}
          className={`rounded-full border px-4 py-2 font-medium ${value === m.key ? 'border-brand bg-brand text-white' : 'border-ink/20 bg-white hover:bg-brand-soft'}`}>
          {m.label}
        </button>
      ))}
    </div>
  )
}
