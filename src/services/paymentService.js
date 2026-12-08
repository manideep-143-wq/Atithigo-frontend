import api, { USE_MOCK } from './api'

export const PAYMENT_METHODS = [
  { key: 'upi', label: 'UPI' }, { key: 'debit', label: 'Debit card' }, { key: 'credit', label: 'Credit card' },
  { key: 'netbanking', label: 'Net banking' }, { key: 'cod', label: 'Cash on Delivery' },
]
const delay = (ms) => new Promise((r) => setTimeout(r, ms))

// DEMO ONLY: no money moves. Real mode: Django creates a Razorpay order, the frontend opens
// Razorpay Checkout with the PUBLIC key id only, then Django verifies the signature.
// Never put the Razorpay secret key in frontend code.
export async function pay({ method, amount, demoOutcome = 'success' }) {
  if (!USE_MOCK) return (await api.post('payments/create/', { method, amount })).data
  await delay(900)
  if (method === 'cod') return { status: 'pending', reference: null }
  return { status: demoOutcome, reference: `DEMO-${Date.now().toString(36).toUpperCase()}` }
}

// DEMO: remember failed attempts so the admin payments page can count them.
const FAILED = 'atithigo_failed_payments'
export const getFailedPayments = () => { try { return JSON.parse(localStorage.getItem(FAILED)) || [] } catch { return [] } }
export const recordFailedPayment = (p) => localStorage.setItem(FAILED, JSON.stringify([{ ...p, at: new Date().toISOString() }, ...getFailedPayments()]))
