import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getBillingConfig } from '../config/billingConfig'
import { getCoupons } from '../services/couponStore'

const CartContext = createContext(null)
const KEY = 'atithigo_cart'

const EMPTY = { restaurant: null, items: [], coupon: null }
const slim = (i, qty) => ({ id: i.id, name: i.name, price: i.price, veg: i.veg, image: i.image, note: i.note || '', qty })

export function CartProvider({ children }) {
  const [state, setState] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY)) || EMPTY } catch { return EMPTY } })
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state])

  // Returns false if the cart holds another restaurant's food (caller should ask the user).
  const addItem = (item, restaurant, qty = 1) => {
    if (state.restaurant && state.restaurant.id !== restaurant.id && state.items.length) return false
    setState((s) => {
      const found = s.items.find((i) => i.id === item.id)
      const items = found
        ? s.items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + qty, note: item.note || i.note } : i))
        : [...s.items, slim(item, qty)]
      return { ...s, restaurant, items }
    })
    return true
  }
  const replaceCart = (restaurant, items) => setState({ restaurant, items: items.map((i) => slim(i, i.qty)), coupon: null })
  const changeQty = (id, delta) =>
    setState((s) => {
      const items = s.items.map((i) => (i.id === id ? { ...i, qty: Math.min(20, i.qty + delta) } : i)).filter((i) => i.qty > 0)
      return items.length ? { ...s, items } : EMPTY
    })
  const removeItem = (id) => changeQty(id, -999)
  const clearCart = () => setState(EMPTY)
  const applyCoupon = (code) => {
    const c = code.trim().toUpperCase()
    const cp = getCoupons()[c]
    if (!cp || cp.active === false) return false
    setState((s) => ({ ...s, coupon: c })); return true
  }
  const removeCoupon = () => setState((s) => ({ ...s, coupon: null }))

  const totals = useMemo(() => {
    const subtotal = state.items.reduce((n, i) => n + i.price * i.qty, 0)
    const delivery = state.items.length ? state.restaurant?.deliveryFee ?? 0 : 0
    const cfg = getBillingConfig()
    const cp = state.coupon && getCoupons()[state.coupon]
    const c = cp && cp.active !== false ? cp : null
    const discount = c ? Math.min(Math.round((subtotal * c.value) / 100), c.max) : 0
    const tax = Math.round(((subtotal - discount) * cfg.taxPercent) / 100)
    return { subtotal, delivery, discount, tax, taxPercent: cfg.taxPercent, total: subtotal - discount + delivery + tax }
  }, [state])

  const count = state.items.reduce((n, i) => n + i.qty, 0)
  return <CartContext.Provider value={{ ...state, count, totals, addItem, replaceCart, changeQty, removeItem, clearCart, applyCoupon, removeCoupon }}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
