import { Link } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState'
export default function NotFound() {
  return <div className="p-6"><EmptyState title="Page not found" message="This page does not exist." action={<Link className="btn-primary" to="/">Back to home</Link>} /></div>
}
