import { useState } from 'react'
// Demo-only availability flag. Real mode: PATCH delivery/me/ { available }.
const KEY = 'atithigo_rider_online'
export function useRiderOnline() {
  const [online, setOnline] = useState(() => localStorage.getItem(KEY) !== 'false')
  const set = (v) => { localStorage.setItem(KEY, String(v)); setOnline(v) }
  return [online, set]
}
export const mine = (all) => all.filter((o) => o.partner)
