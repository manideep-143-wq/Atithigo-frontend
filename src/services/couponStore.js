const KEY = 'atithigo_coupons'
const DEFAULTS = { WELCOME50: { type: 'percent', value: 50, max: 100, label: '50% off, up to ₹100 (first order)', active: true } }
export const getCoupons = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) return s } catch { /* use defaults */ } return DEFAULTS }
export const saveCoupons = (c) => localStorage.setItem(KEY, JSON.stringify(c))
