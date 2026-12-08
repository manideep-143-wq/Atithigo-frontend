import { createContext, useContext, useState } from 'react'
import * as authService from '../services/authService'
import { USE_MOCK } from '../services/api'

const AuthContext = createContext(null)
const KEY = 'atithigo_demo_session' // demo mode only; real mode keeps no token in storage

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (!USE_MOCK) return null
    try { return JSON.parse(sessionStorage.getItem(KEY)) } catch { return null }
  })

  const save = (u) => {
    setUser(u)
    if (USE_MOCK) u ? sessionStorage.setItem(KEY, JSON.stringify(u)) : sessionStorage.removeItem(KEY)
  }

  const login = async (email, password) => { const { user } = await authService.login(email, password); save(user); return user }
  const register = async (payload) => { const { user } = await authService.register(payload); save(user); return user }
  const updateUser = (patch) => save({ ...user, ...patch }) // real mode: PATCH users/me/
  const logout = async () => { await authService.logout(); save(null) }

  return <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)

export const homeForRole = (role) =>
  ({ customer: '/', restaurant: '/restaurant-portal', delivery: '/delivery', admin: '/admin' }[role] || '/')
