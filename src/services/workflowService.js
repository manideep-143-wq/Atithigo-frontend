import api, { USE_MOCK } from './api'
import { DEMO_PARTNER, patchOrder, readOrders } from './orderService'
import { pushNotification } from './notificationService'

// The order workflow shared by the restaurant and delivery dashboards.
// Every action is only allowed in the right stage. Real mode: Django enforces the same rules.
const live = (o) => !o.cancelled
const RULES = {
  // restaurant
  accept:  { can: (o) => live(o) && o.stage === 0, apply: (o) => ({ ...o, stage: 1 }) },
  reject:  { can: (o) => live(o) && o.stage <= 1, apply: (o, reason) => ({ ...o, cancelled: true, rejectReason: reason, payment: { ...o.payment, status: o.payment.status === 'success' ? 'refund_pending' : o.payment.status } }) },
  prepare: { can: (o) => live(o) && o.stage === 1, apply: (o) => ({ ...o, stage: 2 }) },
  ready:   { can: (o) => live(o) && o.stage === 2 && !o.ready, apply: (o) => ({ ...o, ready: true }) },
  // delivery partner
  dAccept:  { can: (o) => live(o) && o.stage === 2 && o.ready && !o.partner, apply: (o) => ({ ...o, partner: DEMO_PARTNER, stage: 3 }) },
  dDecline: { can: (o) => live(o) && o.ready && !o.partner, apply: (o) => ({ ...o, declinedBy: [...(o.declinedBy || []), 'demo-partner'] }) },
  dReached: { can: (o) => live(o) && o.stage === 3 && !o.atRestaurant, apply: (o) => ({ ...o, atRestaurant: true }) },
  dPicked:  { can: (o) => live(o) && o.stage === 3 && o.atRestaurant, apply: (o) => ({ ...o, stage: 4 }) },
  dOut:     { can: (o) => live(o) && o.stage === 4, apply: (o) => ({ ...o, stage: 5 }) },
  dDelivered: { can: (o) => live(o) && o.stage === 5, apply: (o) => ({
    ...o, stage: 6, deliveredAt: new Date().toISOString(),
    // Cash on Delivery is marked paid when the rider confirms delivery.
    payment: o.payment.method === 'cod' ? { ...o.payment, status: 'success', cashCollected: true } : o.payment }) },
}

const MESSAGES = {
  accept: 'The restaurant accepted your order', reject: 'The restaurant could not accept your order', prepare: 'Your food is being prepared',
  ready: 'Your food is ready for pickup', dAccept: 'A delivery partner was assigned', dPicked: 'Your order was picked up',
  dOut: 'Your order is out for delivery', dDelivered: 'Your order was delivered',
}

export async function runAction(orderId, action, arg) {
  if (!USE_MOCK) return (await api.post(`orders/${orderId}/${action}/`, { arg })).data
  const before = readOrders().find((o) => o.id === orderId)
  const after = patchOrder(orderId, (o) => (RULES[action].can(o) ? RULES[action].apply(o, arg) : o))
  if (before && after && JSON.stringify(before) !== JSON.stringify(after) && MESSAGES[action])
    pushNotification(after.userId, `${MESSAGES[action]}${action === 'reject' && arg ? `: ${arg}` : ''} (order ${after.id})`)
  return after
}
