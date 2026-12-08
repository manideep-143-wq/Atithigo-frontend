import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import { useAuth } from '../../context/AuthContext'

// One responsive sidebar layout reused by the restaurant, delivery and admin portals.
export default function DashboardShell({ title, links }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const nav = (
    <nav className="flex flex-col gap-1" aria-label={`${title} menu`}>
      {links.map((l) => (
        <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}
          className={({ isActive }) => `rounded-xl px-4 py-2.5 font-medium ${isActive ? 'bg-brand text-white' : 'hover:bg-brand-soft'}`}>
          {l.label}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen md:flex">
      <aside className={`${open ? 'block' : 'hidden'} fixed inset-0 z-40 overflow-y-auto bg-cream p-4 md:static md:block md:w-64 md:shrink-0 md:border-r md:border-ink/10`}>
        <div className="mb-6 flex items-center justify-between">
          <Logo />
          <button className="md:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <p className="mb-3 px-4 text-sm font-bold text-ink-soft">{title}</p>
        {nav}
      </aside>
      <div className="flex-1">
        <header className="flex items-center gap-3 border-b border-ink/10 bg-white px-4 py-3">
          <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <span className="ml-auto text-sm text-ink-soft">{user?.name}</span>
          <button className="btn-outline py-1.5" onClick={async () => { await logout(); navigate('/login') }}><LogOut size={16} />Log out</button>
        </header>
        <main className="p-4 md:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
