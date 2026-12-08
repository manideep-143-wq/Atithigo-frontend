import { useEffect, useState } from 'react'
// Calls fn now and every `ms` milliseconds, without showing a loading state on refresh.
// Real mode: replace with a Django Channels WebSocket.
export default function usePolling(fn, ms = 3000) {
  const [data, setData] = useState(undefined)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let alive = true
    const run = () => fn().then((d) => alive && setData(d))
    run()
    const t = setInterval(run, ms)
    return () => { alive = false; clearInterval(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])
  return [data, () => setTick((x) => x + 1)]
}
