import { useEffect, useState } from 'react'

// Runs an async function and tracks loading / error / data.
export default function useAsync(fn, deps) {
  const [state, setState] = useState({ loading: true, error: '', data: null })
  useEffect(() => {
    let alive = true
    setState((s) => ({ ...s, loading: true, error: '' }))
    fn().then((data) => alive && setState({ loading: false, error: '', data }))
        .catch((e) => alive && setState({ loading: false, error: e.message || 'Something went wrong.', data: null }))
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return state
}
