import DashboardShell from '../components/dashboard/DashboardShell'
const links = [
  { to: '/restaurant-portal', label: 'Overview', end: true },
  { to: '/restaurant-portal/orders', label: 'Orders' },
  { to: '/restaurant-portal/menu', label: 'Menu' },
  { to: '/restaurant-portal/earnings', label: 'Earnings' },
  { to: '/restaurant-portal/profile', label: 'Profile' },
]
export default function RestaurantLayout() { return <DashboardShell title="Restaurant portal" links={links} /> }
