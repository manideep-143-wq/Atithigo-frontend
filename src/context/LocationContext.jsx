import { createContext, useContext, useState } from 'react'

const LocationContext = createContext(null)
export const SAMPLE_AREAS = ['Secunderabad', 'Jubilee Hills', 'Madhapur', 'Gachibowli', 'Banjara Hills', 'Kukatpally']

export function LocationProvider({ children }) {
  const [location, setLocation] = useState({ label: 'Madhapur, Hyderabad', lat: 17.4486, lng: 78.3908, source: 'manual' })
  const [error, setError] = useState('')

  // Asks the browser for permission. On denial the user can still pick manually.
  const detect = () =>
    new Promise((resolve) => {
      if (!navigator.geolocation) { setError('Location is not supported. Please choose an area.'); return resolve(false) }
      navigator.geolocation.getCurrentPosition(
        (p) => { setLocation({ label: 'Current location', lat: p.coords.latitude, lng: p.coords.longitude, source: 'gps' }); setError(''); resolve(true) },
        () => { setError('Location permission denied. Please choose an area manually.'); resolve(false) }
      )
    })
  const chooseManual = (area) => setLocation({ label: `${area}, Hyderabad`, lat: null, lng: null, source: 'manual' })

  return <LocationContext.Provider value={{ location, error, detect, chooseManual }}>{children}</LocationContext.Provider>
}
export const useLocationCtx = () => useContext(LocationContext)
