import axios from 'axios'

export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/',
  withCredentials: true, // lets Django send the refresh token as an httpOnly cookie
  timeout: 15000,
})

// Access token is kept in memory only (not localStorage) to reduce XSS risk.
let accessToken = null
export const setAccessToken = (t) => { accessToken = t }

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

// Turn network and server errors into messages a person can read.
api.interceptors.response.use((r) => r, (err) => {
  err.message = err.response?.data?.detail || (err.code === 'ERR_NETWORK' ? 'Cannot reach the server. Check that the Django backend is running.' : err.message)
  return Promise.reject(err)
})

export default api
