import api, { USE_MOCK } from './api'

// Mock invoice numbers. Real mode: Django generates unique, sequential invoice numbers.
export function nextInvoiceNumber() {
  const n = Number(localStorage.getItem('atithigo_invoice_seq') || 0) + 1
  localStorage.setItem('atithigo_invoice_seq', String(n))
  return `INV-${new Date().getFullYear()}-${String(n).padStart(5, '0')}`
}
export async function fetchInvoice(orderId) {
  if (!USE_MOCK) return (await api.get(`invoices/${orderId}/`)).data
  throw new Error('Mock mode: invoices are read from the order itself.')
}
