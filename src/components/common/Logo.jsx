export default function Logo({ light = false }) {
  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-display text-2xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        Atithi<span className="text-brand">Go</span>
      </span>
      <span className={`text-[10px] font-bold tracking-[0.3em] ${light ? 'text-white/70' : 'text-ink-soft'}`}>CRAVE NOW</span>
    </span>
  )
}
