// Demo loyalty rule: 1 point per ₹10 on delivered orders. Redeeming points needs the backend.
export const POINTS_RULE = '1 point for every ₹10 on delivered orders'
export const loyaltyPoints = (orders) => orders.filter((o) => !o.cancelled && o.stage >= 6).reduce((n, o) => n + Math.floor(o.totals.total / 10), 0)
export const referralCode = (user) => `ATG${user.name.split(' ').map((w) => w[0]).join('').toUpperCase()}${String(user.id).slice(-3)}`
