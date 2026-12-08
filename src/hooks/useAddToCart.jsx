import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNotify } from '../context/NotificationContext'
import { trackEvent } from '../services/activityService'
import ConfirmDialog from '../components/common/ConfirmDialog'

export default function useAddToCart() {
  const cart = useCart()
  const { notify } = useNotify()
  const [pending, setPending] = useState(null)
  const mini = (r) => ({ id: r.id, name: r.name, area: r.area, deliveryFee: r.deliveryFee })

  const add = (item, restaurant, qty = 1) => {
    if (!restaurant.open) return notify(`${restaurant.name} is closed right now.`, 'error')
    if (cart.addItem(item, mini(restaurant), qty)) { notify(`${item.name} added to cart`); trackEvent('added_to_cart', { itemId: item.id }) }
    else setPending({ item, restaurant, qty })
  }

  const dialog = pending && (
    <ConfirmDialog
      title="Start a new cart?"
      message={`Your cart has items from ${cart.restaurant.name}. Adding ${pending.item.name} will clear it.`}
      confirmLabel="Clear and add"
      onCancel={() => setPending(null)}
      onConfirm={() => { cart.replaceCart(mini(pending.restaurant), [{ ...pending.item, qty: pending.qty }]); notify(`${pending.item.name} added to cart`); setPending(null) }}
    />
  )
  return { add, dialog }
}
