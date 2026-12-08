// Adjustable billing settings (admin can change them). Backend will own these later.
// Tax and commission are demo values, not legal or compliance advice.
const KEY = 'atithigo_billing_config'
const DEFAULTS = { taxPercent: 5, commissionPercent: 20 }
export const DEMO_RIDER_PAYOUT = 40 // flat sample payout per delivery

export const getBillingConfig = () => {
  try { return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY)) || {}) } } catch { return DEFAULTS }
}
export const saveBillingConfig = (cfg) => localStorage.setItem(KEY, JSON.stringify({ taxPercent: Number(cfg.taxPercent), commissionPercent: Number(cfg.commissionPercent) }))
