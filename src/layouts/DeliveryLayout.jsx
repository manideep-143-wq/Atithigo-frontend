import DashboardShell from '../components/dashboard/DashboardShell'
const links = [
  { to: '/delivery', label: 'Overview', end: true },
  { to: '/delivery/orders', label: 'Deliveries' },
  { to: '/delivery/earnings', label: 'Earnings' },
  { to: '/delivery/profile', label: 'Profile' },
]
export default function DeliveryLayout() { return <DashboardShell title="Delivery partner" links={links} /> }
