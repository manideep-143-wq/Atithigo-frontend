import api, { USE_MOCK } from './api'
import { nextInvoiceNumber } from './billingService'
import { pushNotification } from './notificationService'

export const ORDER_STAGES = ['Order placed', 'Restaurant accepted', 'Food preparation', 'Delivery partner assigned', 'Picked up', 'Out for delivery', 'Delivered']
export const DEMO_PARTNER = { name: 'Imran Shaik', phone: '+91 90000 00000', vehicle: 'Bike · TS 09 XX 0000' }
const KEY = 'atithigo_orders'
export const readOrders = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
export const writeOrders = (list) => localStorage.setItem(KEY, JSON.stringify(list))
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))

export const orderState = (o) => (o.cancelled ? 'cancelled' : o.stage >= 6 ? 'completed' : 'active')
export const canCancel = (o) => !o.cancelled && o.stage <= 1

export async function createOrder(payload) {
  if (!USE_MOCK) return (await api.post('orders/', payload)).data
  await delay()
  const now = new Date()
  const order = {
    ...payload,
    id: `AG${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${Math.floor(1000 + Math.random() * 9000)}`,
    invoiceNo: nextInvoiceNumber(), createdAt: now.toISOString(), stage: 0, cancelled: false,
    partner: null,
  }
  writeOrders([order, ...readOrders()])
  pushNotification(order.userId, `Order ${order.id} placed at ${order.restaurant.name}`)
  return order
}
export async function listOrders(userId) {
  if (!USE_MOCK) return (await api.get('orders/')).data
  await delay(150); return readOrders().filter((o) => o.userId === userId)
}
export async function getOrder(id) {
  if (!USE_MOCK) return (await api.get(`orders/${id}/`)).data
  await delay(150); return readOrders().find((o) => o.id === id) || null
}
export const patchOrder = (id, fn) => { const list = readOrders().map((o) => (o.id === id ? fn(o) : o)); writeOrders(list); return list.find((o) => o.id === id) }

export async function cancelOrder(id) {
  if (!USE_MOCK) return (await api.post(`orders/${id}/cancel/`)).data
  return patchOrder(id, (o) => canCancel(o)
    ? { ...o, cancelled: true, payment: { ...o.payment, status: o.payment.status === 'success' ? 'refund_pending' : o.payment.status } } : o)
}
// DEMO: simulates the restaurant/rider moving the order forward. Real mode: Django Channels pushes updates.
export async function advanceStage(id) {
  return patchOrder(id, (o) => o.cancelled || o.stage >= 6 ? o : { ...o, stage: o.stage + 1, partner: o.stage + 1 >= 3 ? DEMO_PARTNER : null })
}

export async function listAllOrders() {
  if (!USE_MOCK) return (await api.get('orders/all/')).data
  return readOrders()
}
