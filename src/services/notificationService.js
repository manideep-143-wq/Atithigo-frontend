// In-app notifications. Demo: localStorage. Real mode: GET notifications/ (+ Django Channels push).
const KEY = 'atithigo_notifications'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
export const pushNotification = (userId, text) =>
  localStorage.setItem(KEY, JSON.stringify([{ id: `${Date.now()}${Math.random()}`, userId, text, at: new Date().toISOString(), read: false }, ...read()].slice(0, 100)))
export const getNotifications = async (userId) => read().filter((n) => n.userId === userId)
export const markAllRead = (userId) => localStorage.setItem(KEY, JSON.stringify(read().map((n) => (n.userId === userId ? { ...n, read: true } : n))))
