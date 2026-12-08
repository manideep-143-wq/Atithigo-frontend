import { foodItems } from '../data/foodItems'
// Menu and open/closed overrides live in localStorage for the demo, so restaurant edits show up for customers.
// Real mode: these become Django API calls.
const MENU = 'atithigo_menu', OPEN = 'atithigo_restaurant_open'
export const getAllFoods = () => { try { const s = JSON.parse(localStorage.getItem(MENU)); if (s) return s } catch { /* defaults */ } return foodItems }
export const saveAllFoods = (list) => localStorage.setItem(MENU, JSON.stringify(list))
const openMap = () => { try { return JSON.parse(localStorage.getItem(OPEN)) || {} } catch { return {} } }
export const applyOpen = (r) => (r.id in openMap() ? { ...r, open: openMap()[r.id] } : r)
export const setRestaurantOpen = (id, open) => localStorage.setItem(OPEN, JSON.stringify({ ...openMap(), [id]: open }))
