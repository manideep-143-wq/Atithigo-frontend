import DashboardShell from '../components/dashboard/DashboardShell'
const links = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/users', label: 'Customers' },
  { to: '/admin/restaurants', label: 'Restaurants' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/delivery-partners', label: 'Delivery partners' },
  { to: '/admin/payments', label: 'Payments' },
  { to: '/admin/billing', label: 'Billing' },
  { to: '/admin/coupons', label: 'Coupons' },
  { to: '/admin/analytics', label: 'Analytics' },
]
export default function AdminLayout() { return <DashboardShell title="Admin" links={links} /> }
