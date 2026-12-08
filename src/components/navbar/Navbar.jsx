import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MapPin, ShoppingCart, User } from 'lucide-react'
import Logo from '../common/Logo'
import LocationSelector from '../common/LocationSelector'
import NotificationBell from './NotificationBell'
import { useAuth, homeForRole } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useLocationCtx } from '../../context/LocationContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { count } = useCart()
  const { location } = useLocationCtx()
  const navigate = useNavigate()
  const [pickLocation, setPickLocation] = useState(false)
  const customer = user?.role === 'customer'
  const link = 'hidden font-medium hover:text-brand'

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3" aria-label="Main">
        <Link to="/" aria-label="AtithiGo home"><Logo /></Link>
        <button onClick={() => setPickLocation(true)} className="flex max-w-[9rem] items-center gap-1 truncate text-sm text-ink-soft hover:text-brand sm:max-w-xs" aria-label={`Delivery location: ${location.label}. Change`}>
          <MapPin size={16} className="shrink-0" /><span className="truncate">{location.label}</span>
        </button>
        <div className="ml-auto flex items-center gap-3">
          <Link to="/restaurants" className={`${link} sm:block`}>Restaurants</Link>
          <Link to="/offers" className={`${link} md:block`}>Offers</Link>
          {customer && <><Link to="/orders" className={`${link} sm:block`}>Orders</Link><Link to="/favorites" className={`${link} lg:block`}>Favourites</Link><Link to="/invoices" className={`${link} lg:block`}>Invoices</Link></>}
          {customer && <NotificationBell userId={user.id} />}
          {(!user || customer) && (
            <Link to="/cart" className="relative p-2" aria-label={`Cart, ${count} items`}>
              <ShoppingCart />
              {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">{count}</span>}
            </Link>
          )}
          {user ? (
            <>
              <Link to={customer ? '/profile' : homeForRole(user.role)} className="flex items-center gap-1 font-medium"><User size={18} /><span className="hidden sm:inline">{user.name.split(' ')[0]}</span></Link>
              <button className="btn-outline py-1.5" onClick={async () => { await logout(); navigate('/') }}>Log out</button>
            </>
          ) : (
            <Link to="/login" className="btn-primary py-1.5">Log in</Link>
          )}
        </div>
      </nav>
      {pickLocation && <LocationSelector onClose={() => setPickLocation(false)} />}
    </header>
  )
}
