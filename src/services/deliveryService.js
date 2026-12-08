import { listAllOrders } from './orderService'
import { runAction } from './workflowService'

// Delivery partner API façade. Real mode endpoints (Django): GET delivery/requests/, POST orders/<id>/<action>/
export const DELIVERY_ACTIONS = { accept: 'dAccept', decline: 'dDecline', reachedRestaurant: 'dReached', pickedUp: 'dPicked', outForDelivery: 'dOut', delivered: 'dDelivered' }
export const listDeliveryOrders = () => listAllOrders()
export const updateDeliveryStatus = (orderId, name) => runAction(orderId, DELIVERY_ACTIONS[name])
