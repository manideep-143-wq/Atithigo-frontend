// Profile data (phone, saved addresses). Demo: localStorage. Real mode: GET/PATCH users/me/ and users/me/addresses/.
const key = (id) => `atithigo_profile_${id}`
const EMPTY = { phone: '', addresses: [] }
export const getProfile = (id) => { try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(key(id))) } } catch { return EMPTY } }
export const saveProfile = (id, profile) => localStorage.setItem(key(id), JSON.stringify(profile))
