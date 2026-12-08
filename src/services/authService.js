import api, { USE_MOCK, setAccessToken } from './api'

export const DEMO_USERS = {
  customer:   { id: 1, name: 'Ravi Kumar',       email: 'customer@atithigo.demo',   role: 'customer' },
  restaurant: { id: 2, name: 'Paradise Manager', email: 'restaurant@atithigo.demo', role: 'restaurant' },
  delivery:   { id: 3, name: 'Imran Shaik',      email: 'delivery@atithigo.demo',   role: 'delivery' },
  admin:      { id: 4, name: 'Platform Admin',   email: 'admin@atithigo.demo',      role: 'admin' },
}
export const DEMO_PASSWORD = 'demo1234'

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export async function login(email, password) {
  if (USE_MOCK) {
    await delay()
    const user = Object.values(DEMO_USERS).find((u) => u.email === email.trim().toLowerCase())
    if (!user || password !== DEMO_PASSWORD) throw new Error('Incorrect email or password.')
    return { user }
  }
  const { data } = await api.post('auth/login/', { email, password })
  setAccessToken(data.access)
  return { user: data.user }
}

export async function register(payload) {
  if (USE_MOCK) {
    await delay()
    return { user: { id: Date.now(), name: payload.name, email: payload.email, role: 'customer' } }
  }
  const { data } = await api.post('auth/register/', payload)
  setAccessToken(data.access)
  return { user: data.user }
}

export async function logout() {
  setAccessToken(null)
  if (!USE_MOCK) await api.post('auth/logout/').catch(() => {})
}
