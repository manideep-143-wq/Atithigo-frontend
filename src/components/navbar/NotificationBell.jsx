import { useState } from 'react'
import { Bell } from 'lucide-react'
import usePolling from '../../hooks/usePolling'
import { getNotifications, markAllRead } from '../../services/notificationService'
import { fmtDate } from '../../utils/format'

export default function NotificationBell({ userId }) {
  const [open, setOpen] = useState(false)
  const [list, refresh] = usePolling(() => getNotifications(userId))
  const unread = (list || []).filter((n) => !n.read).length
  return (
    <div className="relative">
      <button className="relative p-2" aria-expanded={open} aria-label={`Notifications, ${unread} unread`} onClick={() => setOpen(!open)}>
        <Bell />
        {unread > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">{unread}</span>}
      </button>
      {open && (
        <div className="card absolute right-0 z-50 mt-2 w-72 max-w-[85vw] p-3" role="dialog" aria-label="Notifications">
          <div className="mb-2 flex items-center justify-between"><p className="font-bold">Notifications</p><button className="text-sm font-bold text-brand" onClick={() => { markAllRead(userId); refresh() }}>Mark all read</button></div>
          <ul className="max-h-72 space-y-2 overflow-y-auto">
            {(list || []).length === 0 && <li className="text-sm text-ink-soft">Nothing yet.</li>}
            {(list || []).slice(0, 15).map((n) => <li key={n.id} className={`rounded-lg p-2 text-sm ${n.read ? '' : 'bg-brand-soft'}`}>{n.text}<span className="block text-xs text-ink-soft">{fmtDate(n.at)}</span></li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
