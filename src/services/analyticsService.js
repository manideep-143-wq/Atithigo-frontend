import { getBillingConfig } from '../config/billingConfig'

// Dashboards show SAMPLE history (so charts are not empty) plus real demo orders you place.
// Commission rule (demo): commission = commission% of the food subtotal; restaurant net = food - commission.
const DAY = 86400000
const FOOD_RATIO = 0.85 // sample days: share of gross that is food value
export const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}` }
const labelOf = (key) => new Date(`${key}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })

const BASE = {
  platform:   { orders: [38, 45, 52, 41, 60, 72, 66], gross: [14200, 17100, 19800, 15500, 23000, 27800, 25100] },
  restaurant: { orders: [12, 15, 18, 14, 20, 24, 22], gross: [4800, 6000, 7400, 5600, 8200, 9900, 9100] },
}
export const lastDays = (n = 7) => Array.from({ length: n }, (_, i) => dayKey(Date.now() - (n - 1 - i) * DAY))

export function orderFinance(o) {
  const pct = getBillingConfig().commissionPercent
  const food = o.totals.subtotal
  const commission = Math.round((food * pct) / 100)
  return { gross: o.totals.total, food, commission, net: food - commission }
}

// One row per day: orders, gross, commission, restaurant net. Sample days + real orders, filtered by [from, to].
export function financeRows(orders, { scope = 'platform', from, to } = {}) {
  const pct = getBillingConfig().commissionPercent
  const map = {}
  lastDays(7).forEach((k, i) => {
    const gross = BASE[scope].gross[i], food = Math.round(gross * FOOD_RATIO), commission = Math.round((food * pct) / 100)
    map[k] = { key: k, orders: BASE[scope].orders[i], gross, commission, net: food - commission }
  })
  orders.filter((o) => !o.cancelled).forEach((o) => {
    const k = dayKey(o.createdAt), f = orderFinance(o)
    map[k] ||= { key: k, orders: 0, gross: 0, commission: 0, net: 0 }
    map[k].orders += 1; map[k].gross += f.gross; map[k].commission += f.commission; map[k].net += f.net
  })
  return Object.values(map).filter((r) => (!from || r.key >= from) && (!to || r.key <= to)).sort((a, b) => a.key.localeCompare(b.key)).map((r) => ({ ...r, label: labelOf(r.key) }))
}
export const sumRows = (rows) => rows.reduce((t, r) => ({ orders: t.orders + r.orders, gross: t.gross + r.gross, commission: t.commission + r.commission, net: t.net + r.net }), { orders: 0, gross: 0, commission: 0, net: 0 })

export const MONTHLY = [['Jul', 412000], ['Aug', 455000], ['Sep', 489000], ['Oct', 530000], ['Nov', 584000], ['Dec', 150000]].map(([month, gross]) => ({ month, gross }))
export const POPULAR_RESTAURANTS = [['Paradise Biryani', 420], ['Chutneys', 310], ['Burger Barn', 280], ['Sweet Tooth', 240], ['Wok & Roll', 190]].map(([name, orders]) => ({ name, orders }))
export const POPULAR_CATEGORIES = [['Biryani', 38], ['South Indian', 22], ['Burgers', 16], ['Desserts', 12], ['Chinese', 8], ['Pizza', 4]].map(([name, value]) => ({ name, value }))
export const statusCounts = (orders) => {
  const real = { Completed: 0, Cancelled: 0, Active: 0 }
  orders.forEach((o) => { real[o.cancelled ? 'Cancelled' : o.stage >= 6 ? 'Completed' : 'Active'] += 1 })
  return [{ name: 'Completed', value: 860 + real.Completed }, { name: 'Cancelled', value: 58 + real.Cancelled }, { name: 'Active', value: 12 + real.Active }]
}
export const SETTLEMENTS = [
  { ref: 'STL-2026-W48', period: '23 Nov – 29 Nov', amount: 41250, status: 'Paid' },
  { ref: 'STL-2026-W47', period: '16 Nov – 22 Nov', amount: 38900, status: 'Paid' },
  { ref: 'STL-2026-W46', period: '9 Nov – 15 Nov', amount: 36410, status: 'Paid' },
  { ref: 'STL-2026-W49', period: '30 Nov – 6 Dec', amount: 0, status: 'Scheduled' },
]
