// Consent-based activity log. Nothing is recorded unless the customer chose "Allow".
// Real mode: POST analytics/events/ (backend must also honour the consent flag).
const CONSENT = 'atithigo_consent', EVENTS = 'atithigo_events'
export const getConsent = () => localStorage.getItem(CONSENT) // 'granted' | 'denied' | null
export const setConsent = (v) => { localStorage.setItem(CONSENT, v); if (v !== 'granted') clearEvents(); window.dispatchEvent(new Event('atithigo-consent')) }
export const getEvents = () => { try { return JSON.parse(localStorage.getItem(EVENTS)) || [] } catch { return [] } }
export const clearEvents = () => localStorage.removeItem(EVENTS)
export function trackEvent(type, data = {}) {
  if (getConsent() !== 'granted') return
  localStorage.setItem(EVENTS, JSON.stringify([{ type, data, at: new Date().toISOString() }, ...getEvents()].slice(0, 200)))
}
